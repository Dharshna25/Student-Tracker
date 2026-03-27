# API Documentation - Student Performance Tracker

## Base URL

```
http://localhost:3000
```

## Response Format

All API responses follow this structure:

```json
{
  "status": 200,
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## HTTP Status Codes

| Code | Meaning                                         |
| ---- | ----------------------------------------------- |
| 200  | OK - Request successful                         |
| 201  | Created - Resource created successfully         |
| 400  | Bad Request - Invalid input or validation error |
| 404  | Not Found - Resource not found                  |
| 409  | Conflict - Resource already exists              |
| 500  | Internal Server Error - Server error            |

---

## 📚 Endpoints

### 1. Get Student by Roll Number

**Endpoint:** `GET /student/:roll`

**Description:** Retrieve a specific student's details by roll number

**Parameters:**

- `roll` (path parameter) - Student's roll number (integer)

**Example Request:**

```bash
curl http://localhost:3000/student/1
```

**Success Response (200):**

```json
{
  "status": 200,
  "success": true,
  "message": "Student retrieved successfully",
  "data": {
    "roll_no": 1,
    "name": "John Doe",
    "address": "123 Main St",
    "marks": 85,
    "grade": "B",
    "date_added": "2025-03-26T10:30:00.000Z"
  }
}
```

**Error Response (404):**

```json
{
  "status": 404,
  "success": false,
  "message": "Student with roll number 999 not found"
}
```

---

### 2. Get All Students (Paginated)

**Endpoint:** `GET /students`

**Description:** Retrieve all students with pagination support

**Query Parameters:**

- `limit` (optional) - Number of records per page (default: 10)
- `offset` (optional) - Number of records to skip (default: 0)

**Example Request:**

```bash
curl "http://localhost:3000/students?limit=10&offset=0"
```

**Success Response (200):**

```json
{
  "status": 200,
  "success": true,
  "message": "Students retrieved successfully",
  "data": [
    {
      "roll_no": 1,
      "name": "John Doe",
      "address": "123 Main St",
      "marks": 85,
      "grade": "B",
      "date_added": "2025-03-26T10:30:00.000Z"
    }
  ],
  "pagination": {
    "limit": 10,
    "offset": 0,
    "total": 5
  }
}
```

---

### 3. Add New Student

**Endpoint:** `POST /add`

**Description:** Create a new student record. Grade is automatically calculated based on marks.

**Request Body:**

```json
{
  "roll_no": 1,
  "name": "John Doe",
  "address": "123 Main Street",
  "marks": 85
}
```

**Required Fields:**

- `roll_no` - Unique identifier (integer)
- `name` - Student's name (string, max 100 characters)
- `marks` - Marks scored (integer, 0-100)

**Optional Fields:**

- `address` - Student's address (string, max 255 characters)

**Example Request:**

```bash
curl -X POST http://localhost:3000/add \
  -H "Content-Type: application/json" \
  -d '{
    "roll_no": 5,
    "name": "Jane Smith",
    "address": "456 Oak Avenue",
    "marks": 92
  }'
```

**Success Response (201):**

```json
{
  "status": 201,
  "success": true,
  "message": "✅ Student added successfully",
  "data": {
    "roll_no": 5,
    "name": "Jane Smith",
    "address": "456 Oak Avenue",
    "marks": 92,
    "grade": "A"
  }
}
```

**Validation Error Response (400):**

```json
{
  "status": 400,
  "success": false,
  "message": "Validation error",
  "errors": ["Marks must be a number between 0 and 100"]
}
```

**Conflict Response (409):**

```json
{
  "status": 409,
  "success": false,
  "message": "Student with roll number 5 already exists"
}
```

---

### 4. Update Student

**Endpoint:** `PUT /update/:roll`

**Description:** Update student details (name, address, or marks). Grade is recalculated if marks are updated.

**Parameters:**

- `roll` (path parameter) - Student's roll number (integer)

**Request Body:**

```json
{
  "name": "Updated Name",
  "address": "New Address",
  "marks": 88
}
```

**Optional Fields:**

- `name` - Updated name
- `address` - Updated address
- `marks` - Updated marks (0-100)

**Example Request:**

```bash
curl -X PUT http://localhost:3000/update/1 \
  -H "Content-Type: application/json" \
  -d '{
    "marks": 88,
    "address": "789 New Street"
  }'
```

**Success Response (200):**

```json
{
  "status": 200,
  "success": true,
  "message": "✅ Student updated successfully"
}
```

**Not Found Response (404):**

```json
{
  "status": 404,
  "success": false,
  "message": "Student with roll number 999 not found"
}
```

---

### 5. Delete Student

**Endpoint:** `DELETE /delete/:roll`

**Description:** Delete a student record by roll number

**Parameters:**

- `roll` (path parameter) - Student's roll number (integer)

**Example Request:**

```bash
curl -X DELETE http://localhost:3000/delete/1
```

**Success Response (200):**

```json
{
  "status": 200,
  "success": true,
  "message": "✅ Student deleted successfully"
}
```

**Not Found Response (404):**

```json
{
  "status": 404,
  "success": false,
  "message": "Student with roll number 999 not found"
}
```

---

### 6. Get Class Statistics

**Endpoint:** `GET /stats`

**Description:** Retrieve aggregate statistics for all students

**Example Request:**

```bash
curl http://localhost:3000/stats
```

**Success Response (200):**

```json
{
  "status": 200,
  "success": true,
  "message": "Statistics retrieved successfully",
  "data": {
    "totalStudents": 5,
    "averageMarks": 81,
    "highestMarks": 95,
    "lowestMarks": 45,
    "passPercentage": 80,
    "gradeDistribution": {
      "A": 2,
      "B": 1,
      "C": 1,
      "D": 0,
      "F": 1
    }
  }
}
```

**Fields Explanation:**

- `totalStudents` - Total number of students
- `averageMarks` - Average marks across all students
- `highestMarks` - Highest marks scored
- `lowestMarks` - Lowest marks scored
- `passPercentage` - Percentage of students who passed (marks ≥ 60)
- `gradeDistribution` - Count of students in each grade

---

### 7. Export to CSV

**Endpoint:** `GET /export/csv`

**Description:** Download all student records as CSV file

**Example Request:**

```bash
curl http://localhost:3000/export/csv > students.csv
```

**Response:**

- Content-Type: `text/csv`
- File format: Comma-separated values
- Columns: Roll No, Name, Address, Marks, Grade, Date Added

**CSV Sample:**

```
Roll No,Name,Address,Marks,Grade,Date Added
1,"John Doe","123 Main St",85,B,2025-03-26T10:30:00.000Z
2,"Jane Smith","456 Oak Ave",92,A,2025-03-26T10:35:00.000Z
```

---

### 8. Export to Excel

**Endpoint:** `GET /export/excel`

**Description:** Download all student records as Excel file with formatting

**Example Request:**

```bash
curl http://localhost:3000/export/excel > students.xlsx
```

**Response:**

- Content-Type: `application/vnd.ms-excel`
- File format: Excel spreadsheet (.xlsx)
- Features:
  - Header row with bold white text on blue background
  - Grade cells colored based on grade (A=Green, B=Blue, C=Yellow, D=Orange, F=Red)
  - Proper column widths for readability
  - Columns: Roll No, Name, Address, Marks, Grade, Date Added

---

## 🔍 Error Handling

All errors follow this format:

```json
{
  "status": 400,
  "success": false,
  "message": "Error description",
  "errors": ["Specific error 1", "Specific error 2"]
}
```

### Common Errors

**Invalid Roll Number (400):**

```json
{
  "status": 400,
  "success": false,
  "message": "Roll number must be a valid number",
  "errors": ["Roll number must be a valid number"]
}
```

**Validation Failed (400):**

```json
{
  "status": 400,
  "success": false,
  "message": "Validation error",
  "errors": ["Name is required", "Marks must be between 0 and 100"]
}
```

**Route Not Found (404):**

```json
{
  "status": 404,
  "success": false,
  "message": "Route not found",
  "path": "/invalid-endpoint"
}
```

---

## 📊 Grade Calculation Rules

Grades are automatically calculated based on marks:

| Marks Range | Grade | Description  |
| ----------- | ----- | ------------ |
| 90-100      | A     | Excellent    |
| 80-89       | B     | Very Good    |
| 70-79       | C     | Good         |
| 60-69       | D     | Satisfactory |
| 0-59        | F     | Fail         |

---

## 🧪 Testing with curl

### Add a Student

```bash
curl -X POST http://localhost:3000/add \
  -H "Content-Type: application/json" \
  -d '{
    "roll_no": 101,
    "name": "Test Student",
    "address": "Test Address",
    "marks": 75
  }'
```

### View a Student

```bash
curl http://localhost:3000/student/101
```

### Update a Student

```bash
curl -X PUT http://localhost:3000/update/101 \
  -H "Content-Type: application/json" \
  -d '{"marks": 88}'
```

### Delete a Student

```bash
curl -X DELETE http://localhost:3000/delete/101
```

### Get Statistics

```bash
curl http://localhost:3000/stats
```

### Export CSV

```bash
curl http://localhost:3000/export/csv > data.csv
```

### Export Excel

```bash
curl http://localhost:3000/export/excel > data.xlsx
```

---

## 📝 Request/Response Examples

### Complete Workflow

**1. Add Student**

```bash
POST /add
{
  "roll_no": 1,
  "name": "Rahul Kumar",
  "address": "Delhi",
  "marks": 85
}
```

**2. Retrieve Student**

```bash
GET /student/1
```

**3. Update Marks**

```bash
PUT /update/1
{
  "marks": 90
}
```

**4. Get Statistics**

```bash
GET /stats
```

**5. Export Data**

```bash
GET /export/csv
```

---

## ⚠️ Validation Rules

### Student Fields

**Roll No:**

- Required
- Must be a valid integer
- Must be unique
- Cannot be empty

**Name:**

- Required
- Cannot be empty
- Maximum 100 characters

**Marks:**

- Required
- Must be a number
- Range: 0-100

**Address:**

- Optional
- Maximum 255 characters

---

## 🔐 Security Notes

- All queries use parameterized statements to prevent SQL injection
- Input is validated on both client and server sides
- No sensitive information is exposed in error messages
- Credentials are stored in `.env` file, not in code
- Database credentials are not logged

---

## 📞 Support

For issues or questions about the API:

1. Check the error message provided in the response
2. Verify request format matches examples
3. Ensure all required fields are provided
4. Check database connection
5. Review server logs for detailed errors

---

**API Version:** 1.0.0
**Last Updated:** March 2025
