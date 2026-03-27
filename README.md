# Student Performance Tracker 🎓

A modern, full-stack Student Performance Management System built with Express.js, MySQL, and Bootstrap. This application helps schools track student records, automatically calculate grades, analyze performance metrics, and export data efficiently.

## ✨ Key Features

- **📊 Dashboard Analytics** - Real-time performance metrics and visualizations
- **➕ Student Management** - Add, view, edit, and delete student records
- **🎯 Automatic Grade Calculation** - Grades calculated automatically based on marks
- **📈 Performance Insights** - Grade distribution, class statistics, and pass rates
- **📥 Data Export** - Export student records to CSV and Excel formats
- **🎨 Modern UI** - Responsive Bootstrap-based interface
- **✅ Input Validation** - Comprehensive client and server-side validation
- **🔒 Security** - Environment-based configuration, no hardcoded credentials
- **📱 Mobile Responsive** - Works seamlessly on all devices

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- npm or yarn

### Installation

1. **Clone/Download the project**

   ```bash
   cd student-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   ```bash
   # Copy the example file
   cp .env.example .env

   # Edit .env and add your database credentials
   # DB_HOST=localhost
   # DB_USER=root
   # DB_PASSWORD=your_password
   # DB_NAME=student_db
   ```

4. **Create MySQL Database**

   ```bash
   mysql -u root -p
   ```

   In MySQL:

   ```sql
   CREATE DATABASE student_db;
   USE student_db;
   ```

   The tables will be created automatically when the server starts.

5. **Start the server**

   ```bash
   npm start
   ```

   Server will run on `http://localhost:3000`

## 📁 Project Structure

```
student-tracker/
├── config/
│   └── database.js              # Database configuration
├── middlewares/
│   ├── validation.js            # Input validation utilities
│   └── errorHandler.js          # Error handling middleware
├── services/
│   ├── gradeCalculator.js       # Grade calculation logic
│   └── exportService.js         # CSV/Excel export service
├── public/
│   ├── index.html               # Main HTML interface
│   ├── script.js                # Frontend JavaScript
│   └── style.css                # Custom styling
├── .env                         # Environment variables (git ignored)
├── .env.example                 # Environment template
├── .gitignore                   # Git ignore rules
├── server.js                    # Main Express server
├── package.json                 # Project dependencies
├── API.md                       # API documentation
└── README.md                    # This file
```

## 🎯 Grade Scale

| Grade | Range  | Description  |
| ----- | ------ | ------------ |
| **A** | 90-100 | Excellent    |
| **B** | 80-89  | Very Good    |
| **C** | 70-79  | Good         |
| **D** | 60-69  | Satisfactory |
| **F** | 0-59   | Fail         |

## 📊 Dashboard Features

The dashboard displays:

- **Total Students** - Count of all registered students
- **Class Average** - Average marks of all students
- **Highest Marks** - Best performance in the class
- **Pass Percentage** - Percentage of students who passed (≥60)
- **Grade Distribution** - Visual chart of students by grade
- **Performance Summary** - Detailed statistics view

## 🔑 API Endpoints

For detailed API documentation, refer to `API.md`

### Quick Reference

- `GET /student/:roll` - Get specific student
- `POST /add` - Add new student
- `GET /students` - Get all students (paginated)
- `PUT /update/:roll` - Update student
- `DELETE /delete/:roll` - Delete student
- `GET /stats` - Get class statistics
- `GET /export/csv` - Export to CSV
- `GET /export/excel` - Export to Excel

## 🛠 Technologies Used

- **Frontend**
  - HTML5, CSS3, Vanilla JavaScript
  - Bootstrap 5 - Responsive UI framework
  - Chart.js - Data visualization
  - Font Awesome - Icons

- **Backend**
  - Express.js - Web framework
  - Node.js - Runtime environment
  - MySQL2 - Database driver
  - dotenv - Environment management
  - bcryptjs - Password hashing (prepared for auth)
  - jsonwebtoken - JWT tokens (prepared for auth)
  - exceljs - Excel export
  - csv-stringify - CSV export

## 🔒 Security Features

- ✅ No hardcoded credentials (environment variables)
- ✅ SQL injection protection (parameterized queries)
- ✅ Input validation on both client and server
- ✅ Proper HTTP status codes
- ✅ Error messages without sensitive data
- ✅ `.env` file excluded from git
- ✅ CORS enabled
- ✅ Request logging

## 📝 Usage Examples

### Adding a Student

1. Navigate to "Add Student" section
2. Fill in the form:
   - Roll No: Unique student identifier
   - Name: Student's full name
   - Address: Student's address
   - Marks: Student's marks (0-100)
3. Grade will automatically calculate
4. Click "Add Student"

### Viewing Students

1. Go to "View Students"
2. Search by name or roll number
3. Click buttons to edit or delete
4. View calculated grades and dates

### Exporting Data

1. Navigate to "Export" section
2. Choose export format:
   - **CSV** - For use in spreadsheets
   - **Excel** - With formatting and colored grades
3. File downloads automatically

### Dashboard Analytics

1. Dashboard loads automatically on page load
2. View real-time statistics
3. See grade distribution chart
4. Click "Refresh Dashboard" for latest data

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific test
npm test -- gradeCalculator.test.js
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Make your changes
4. Commit (`git commit -m 'Add AmazingFeature'`)
5. Push to branch (`git push origin feature/AmazingFeature`)
6. Open a Pull Request

## 📝 Sample Data

Add sample students for testing:

```bash
# Roll 1: Failure
Name: Aarav Singh, Marks: 45

# Roll 2: Pass (D grade)
Name: Bhavna Patel, Marks: 62

# Roll 3: Good (C grade)
Name: Chirag Das, Marks: 75

# Roll 4: Very Good (B grade)
Name: Divya Sharma, Marks: 85

# Roll 5: Excellent (A grade)
Name: Esha Gupta, Marks: 95
```

## 🐛 Troubleshooting

### Database Connection Error

- Verify MySQL server is running
- Check `.env` credentials
- Ensure database `student_db` exists

### Port Already in Use

```bash
# Change PORT in .env file
PORT=3001
```

### Missing Dependencies

```bash
rm -rf node_modules package-lock.json
npm install
```

## 📧 Support

For issues or questions:

1. Check `API.md` for endpoint details
2. Review error messages in console
3. Verify database connection
4. Check `.env` configuration

## 📄 License

This project is open source and available under the MIT License.

## 🎓 Learning Resources

This project demonstrates:

- Full-stack development with Node.js and MySQL
- RESTful API design
- Frontend-backend communication
- Database management
- Error handling and validation
- Modern web development practices
- Bootstrap UI framework
- Data visualization with Chart.js
- File export functionality

## 🌟 Future Enhancements

- [ ] User authentication and authorization
- [ ] Search and advanced filtering
- [ ] Pagination improvements
- [ ] Email notifications
- [ ] Performance analytics
- [ ] Attendance tracking
- [ ] Grade cutoff customization
- [ ] Data import from Excel
- [ ] Backup and restore functionality
- [ ] Multi-school support

## 📞 Contact

Created as a portfolio project to demonstrate full-stack development capabilities.

---

**Last Updated:** March 2025
**Version:** 1.0.0
**Status:** Production Ready
