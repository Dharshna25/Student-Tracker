const { stringify } = require('csv-stringify/sync');
const ExcelJS = require('exceljs');
const fs = require('fs');
const path = require('path');

const exportService = {
    /**
     * Export students to CSV format
     */
    exportToCSV: (students) => {
        try {
            const data = students.map(s => ({
                'Roll No': s.roll_no,
                'Name': s.name,
                'Address': s.address || '',
                'Marks': s.marks,
                'Grade': s.grade,
                'Date Added': s.date_added
            }));

            const csv = stringify(data, {
                header: true,
                delimiter: ','
            });

            return csv;
        } catch (error) {
            console.error('Error generating CSV:', error);
            throw new Error('Failed to generate CSV');
        }
    },

    /**
     * Export students to Excel format
     */
    exportToExcel: async (students) => {
        try {
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Students');

            // Add header row
            worksheet.columns = [
                { header: 'Roll No', key: 'roll_no', width: 12 },
                { header: 'Name', key: 'name', width: 25 },
                { header: 'Address', key: 'address', width: 30 },
                { header: 'Marks', key: 'marks', width: 10 },
                { header: 'Grade', key: 'grade', width: 10 },
                { header: 'Date Added', key: 'date_added', width: 20 }
            ];

            // Style header row
            const headerRow = worksheet.getRow(1);
            headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
            headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0D6EFD' } };
            headerRow.alignment = { horizontal: 'center', vertical: 'middle' };

            // Add data rows
            students.forEach((student) => {
                worksheet.addRow({
                    roll_no: student.roll_no,
                    name: student.name,
                    address: student.address || '',
                    marks: student.marks,
                    grade: student.grade,
                    date_added: student.date_added
                });
            });

            // Format data rows
            worksheet.eachRow((row, rowNumber) => {
                if (rowNumber > 1) {
                    row.alignment = { horizontal: 'left', vertical: 'middle' };
                    // Color grade cells based on grade
                    const gradeCell = row.getCell('grade');
                    const grade = gradeCell.value;
                    const gradeColors = {
                        'A': { argb: 'FF28a745' }, // Green
                        'B': { argb: 'FF17a2b8' }, // Blue
                        'C': { argb: 'FFffc107' }, // Yellow
                        'D': { argb: 'FFfd7e14' }, // Orange
                        'F': { argb: 'FFdc3545' }  // Red
                    };

                    if (gradeColors[grade]) {
                        gradeCell.font = { color: { argb: 'FFFFFFFF' }, bold: true };
                        gradeCell.fill = { type: 'pattern', pattern: 'solid', fgColor: gradeColors[grade] };
                    }
                }
            });

            // Generate buffer
            const buffer = await workbook.xlsx.writeBuffer();
            return buffer;
        } catch (error) {
            console.error('Error generating Excel:', error);
            throw new Error('Failed to generate Excel file');
        }
    }
};

module.exports = exportService;
