const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Dharshna@2004",
    database: "student_db"
});

db.connect(err => {
    if (err) console.log(err);
    else console.log("Connected to MySQL");
});

module.exports = db;