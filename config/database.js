require('dotenv').config();
const mysql = require('mysql2');

// Validate environment variables
const requiredEnvVars = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
const missingEnvVars = requiredEnvVars.filter(variable => !process.env[variable]);

if (missingEnvVars.length > 0) {
    throw new Error(`Missing required environment variables: ${missingEnvVars.join(', ')}`);
}

const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'student_db'
});

db.connect(err => {
    if (err) {
        console.error('❌ Failed to connect to MySQL:', err.message);
        process.exit(1);
    } else {
        console.log('✅ Connected to MySQL');
        initializeDatabase();
    }
});

// Initialize database tables with proper schema
function initializeDatabase() {
    // Create students table
    const studentsTableSQL = `
        CREATE TABLE IF NOT EXISTS students (
            roll_no INT PRIMARY KEY AUTO_INCREMENT,
            name VARCHAR(100) NOT NULL,
            address VARCHAR(255),
            marks INT CHECK (marks >= 0 AND marks <= 100),
            grade VARCHAR(2),
            date_added TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;

    // Create admin_users table for authentication
    const adminTableSQL = `
        CREATE TABLE IF NOT EXISTS admin_users (
            id INT PRIMARY KEY AUTO_INCREMENT,
            username VARCHAR(50) UNIQUE NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;

    db.query(studentsTableSQL, (err) => {
        if (err) {
            console.error('Error creating students table:', err);
        } else {
            console.log('✅ Students table ready');
        }
    });

    db.query(adminTableSQL, (err) => {
        if (err) {
            console.error('Error creating admin_users table:', err);
        } else {
            console.log('✅ Admin users table ready');
        }
    });
}

module.exports = db;
