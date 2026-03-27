require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const db = require('./config/database');
const validate = require('./middlewares/validation');
const { errorHandler, notFoundHandler, AppError } = require('./middlewares/errorHandler');
const gradeCalculator = require('./services/gradeCalculator');
const exportService = require('./services/exportService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
    console.log(`📨 ${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// ============================================
// 🔍 GET - Retrieve student by roll number
// ============================================
app.get('/student/:roll', (req, res, next) => {
    try {
        const roll = req.params.roll;

        // Validate roll number
        const validation = validate.rollNumber(roll);
        if (!validation.isValid) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: validation.errors[0],
                errors: validation.errors
            });
        }

        db.query(
            'SELECT * FROM students WHERE roll_no = ?',
            [roll],
            (err, results) => {
                if (err) {
                    console.error('❌ Database error:', err);
                    return res.status(500).json({
                        status: 500,
                        success: false,
                        message: 'Database error while fetching student'
                    });
                }

                if (results.length === 0) {
                    return res.status(404).json({
                        status: 404,
                        success: false,
                        message: `Student with roll number ${roll} not found`
                    });
                }

                res.status(200).json({
                    status: 200,
                    success: true,
                    message: 'Student retrieved successfully',
                    data: results[0]
                });
            }
        );
    } catch (error) {
        next(error);
    }
});

// ============================================
// 📋 GET - Get all students (with pagination)
// ============================================
app.get('/students', (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 10;
        const offset = parseInt(req.query.offset) || 0;

        db.query(
            'SELECT * FROM students ORDER BY roll_no DESC LIMIT ? OFFSET ?',
            [limit, offset],
            (err, results) => {
                if (err) {
                    console.error('❌ Database error:', err);
                    return res.status(500).json({
                        status: 500,
                        success: false,
                        message: 'Database error while fetching students'
                    });
                }

                // Get total count
                db.query('SELECT COUNT(*) as total FROM students', (countErr, countResult) => {
                    if (countErr) {
                        console.error('❌ Database error:', countErr);
                        return res.status(500).json({
                            status: 500,
                            success: false,
                            message: 'Database error'
                        });
                    }

                    res.status(200).json({
                        status: 200,
                        success: true,
                        message: 'Students retrieved successfully',
                        data: results,
                        pagination: {
                            limit: limit,
                            offset: offset,
                            total: countResult[0].total
                        }
                    });
                });
            }
        );
    } catch (error) {
        next(error);
    }
});

// ============================================
// ➕ POST - Add new student
// ============================================
app.post('/add', (req, res, next) => {
    try {
        const { roll_no, name, address, marks } = req.body;

        // Validate input
        const validation = validate.student(req.body);
        if (!validation.isValid) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: 'Validation error',
                errors: validation.errors
            });
        }

        // Calculate grade
        const grade = gradeCalculator.calculateGrade(marks);

        // Insert into database
        const sql = 'INSERT INTO students (roll_no, name, address, marks, grade) VALUES (?, ?, ?, ?, ?)';
        db.query(
            sql,
            [roll_no, name, address, marks, grade],
            (err, result) => {
                if (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        return res.status(409).json({
                            status: 409,
                            success: false,
                            message: `Student with roll number ${roll_no} already exists`
                        });
                    }
                    console.error('❌ Database error:', err);
                    return res.status(500).json({
                        status: 500,
                        success: false,
                        message: 'Error adding student to database'
                    });
                }

                res.status(201).json({
                    status: 201,
                    success: true,
                    message: '✅ Student added successfully',
                    data: {
                        roll_no: roll_no,
                        name: name,
                        address: address,
                        marks: marks,
                        grade: grade
                    }
                });
            }
        );
    } catch (error) {
        next(error);
    }
});

// ============================================
// 📝 PUT - Update student (edit marks/details)
// ============================================
app.put('/update/:roll', (req, res, next) => {
    try {
        const roll = req.params.roll;
        const { name, address, marks } = req.body;

        // Validate roll number
        const rollValidation = validate.rollNumber(roll);
        if (!rollValidation.isValid) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: rollValidation.errors[0]
            });
        }

        // Validate marks if provided
        if (marks !== undefined) {
            const marksNum = parseInt(marks);
            if (isNaN(marksNum) || marksNum < 0 || marksNum > 100) {
                return res.status(400).json({
                    status: 400,
                    success: false,
                    message: 'Marks must be a number between 0 and 100'
                });
            }
        }

        const grade = marks !== undefined ? gradeCalculator.calculateGrade(marks) : undefined;

        // Build update query dynamically
        let updateFields = [];
        let updateValues = [];

        if (name) {
            updateFields.push('name = ?');
            updateValues.push(name);
        }
        if (address) {
            updateFields.push('address = ?');
            updateValues.push(address);
        }
        if (marks !== undefined) {
            updateFields.push('marks = ?');
            updateValues.push(marks);
            updateFields.push('grade = ?');
            updateValues.push(grade);
        }

        if (updateFields.length === 0) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: 'No fields to update'
            });
        }

        updateValues.push(roll);

        const sql = `UPDATE students SET ${updateFields.join(', ')} WHERE roll_no = ?`;

        db.query(sql, updateValues, (err, result) => {
            if (err) {
                console.error('❌ Database error:', err);
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: 'Error updating student'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    status: 404,
                    success: false,
                    message: `Student with roll number ${roll} not found`
                });
            }

            res.status(200).json({
                status: 200,
                success: true,
                message: '✅ Student updated successfully'
            });
        });
    } catch (error) {
        next(error);
    }
});

// ============================================
// ❌ DELETE - Delete student
// ============================================
app.delete('/delete/:roll', (req, res, next) => {
    try {
        const roll = req.params.roll;

        // Validate roll number
        const validation = validate.rollNumber(roll);
        if (!validation.isValid) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: validation.errors[0]
            });
        }

        db.query(
            'DELETE FROM students WHERE roll_no = ?',
            [roll],
            (err, result) => {
                if (err) {
                    console.error('❌ Database error:', err);
                    return res.status(500).json({
                        status: 500,
                        success: false,
                        message: 'Error deleting student'
                    });
                }

                if (result.affectedRows === 0) {
                    return res.status(404).json({
                        status: 404,
                        success: false,
                        message: `Student with roll number ${roll} not found`
                    });
                }

                res.status(200).json({
                    status: 200,
                    success: true,
                    message: '✅ Student deleted successfully'
                });
            }
        );
    } catch (error) {
        next(error);
    }
});

// ============================================
// 📊 GET - Class statistics and performance
// ============================================
app.get('/stats', (req, res, next) => {
    try {
        db.query('SELECT * FROM students', (err, results) => {
            if (err) {
                console.error('❌ Database error:', err);
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: 'Error fetching statistics'
                });
            }

            const stats = gradeCalculator.calculateStatistics(results);

            res.status(200).json({
                status: 200,
                success: true,
                message: 'Statistics retrieved successfully',
                data: stats
            });
        });
    } catch (error) {
        next(error);
    }
});

// ============================================
// 📥 GET - Export to CSV
// ============================================
app.get('/export/csv', (req, res, next) => {
    try {
        db.query('SELECT * FROM students ORDER BY roll_no', (err, results) => {
            if (err) {
                console.error('❌ Database error:', err);
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: 'Error exporting data'
                });
            }

            try {
                const csv = exportService.exportToCSV(results);

                res.setHeader('Content-Type', 'text/csv');
                res.setHeader('Content-Disposition', 'attachment; filename="students_' + new Date().getTime() + '.csv"');
                res.send(csv);
            } catch (exportErr) {
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: exportErr.message
                });
            }
        });
    } catch (error) {
        next(error);
    }
});

// ============================================
// 📥 GET - Export to Excel
// ============================================
app.get('/export/excel', (req, res, next) => {
    try {
        db.query('SELECT * FROM students ORDER BY roll_no', async (err, results) => {
            if (err) {
                console.error('❌ Database error:', err);
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: 'Error exporting data'
                });
            }

            try {
                const buffer = await exportService.exportToExcel(results);

                res.setHeader('Content-Type', 'application/vnd.ms-excel');
                res.setHeader('Content-Disposition', 'attachment; filename="students_' + new Date().getTime() + '.xlsx"');
                res.send(buffer);
            } catch (exportErr) {
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: exportErr.message
                });
            }
        });
    } catch (error) {
        next(error);
    }
});

// ============================================
// 404 and Error Handling
// ============================================
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 Server running on http://localhost:${PORT}`);
    console.log(`📚 Student Performance Tracker is ready!\n`);
});