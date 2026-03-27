let allStudents = [];
let currentEditRollNo = null;

// Show/Hide sections
function showSection(section) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(sec => sec.style.display = 'none');
    document.getElementById(section).style.display = 'block';

    if (section === 'dashboard') loadDashboard();
    if (section === 'viewAll') loadAllStudents();
}

// Show alert messages
function showAlert(message, type = 'success') {
    const alertContainer = document.getElementById('alertContainer');
    const alertId = 'alert-' + Date.now();

    const alertHTML = `
        <div id="${alertId}" class="alert alert-${type} alert-dismissible fade show" role="alert">
            <i class="fas fa-check-circle"></i> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    alertContainer.innerHTML += alertHTML;

    setTimeout(() => {
        const elem = document.getElementById(alertId);
        if (elem) elem.remove();
    }, 4000);
}

// ============================================
// Dashboard Functions
// ============================================
async function loadDashboard() {
    try {
        // Show loading state
        document.getElementById('totalStudents').textContent = '⏳';
        document.getElementById('averageMarks').textContent = '⏳';
        document.getElementById('highestMarks').textContent = '⏳';
        document.getElementById('passPercentage').textContent = '⏳';

        const response = await fetch('/stats');

        if (!response.ok) {
            throw new Error('Failed to fetch stats');
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Error loading dashboard');
        }

        const stats = result.data;

        // Update stat cards
        document.getElementById('totalStudents').textContent = stats.totalStudents;
        document.getElementById('averageMarks').textContent = stats.averageMarks;
        document.getElementById('highestMarks').textContent = stats.highestMarks;
        document.getElementById('passPercentage').textContent = stats.passPercentage + '%';

        // Update grade distribution chart
        updateGradeChart(stats.gradeDistribution);

        // Update performance summary
        updatePerformanceSummary(stats);

        console.log('Dashboard loaded successfully');
    } catch (error) {
        console.error('Error loading dashboard:', error);
        // Set error values
        document.getElementById('totalStudents').textContent = '❌';
        document.getElementById('averageMarks').textContent = '❌';
        document.getElementById('highestMarks').textContent = '❌';
        document.getElementById('passPercentage').textContent = '❌';

        document.getElementById('performanceSummary').innerHTML = '<p class="text-danger"><strong>Error loading dashboard. Check server connection.</strong></p>';
    }
}

function updateGradeChart(gradeDistribution) {
    const ctx = document.getElementById('gradeChart').getContext('2d');

    // Destroy existing chart if it exists
    if (window.gradeChartInstance) {
        window.gradeChartInstance.destroy();
    }

    window.gradeChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['A (90-100)', 'B (80-89)', 'C (70-79)', 'D (60-69)', 'F (<60)'],
            datasets: [{
                data: [
                    gradeDistribution.A || 0,
                    gradeDistribution.B || 0,
                    gradeDistribution.C || 0,
                    gradeDistribution.D || 0,
                    gradeDistribution.F || 0
                ],
                backgroundColor: ['#28a745', '#17a2b8', '#ffc107', '#fd7e14', '#dc3545'],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updatePerformanceSummary(stats) {
    const summary = document.getElementById('performanceSummary');

    if (stats.totalStudents === 0) {
        summary.innerHTML = '<p class="text-muted">No students added yet</p>';
        return;
    }

    summary.innerHTML = `
        <ul class="list-group list-group-flush">
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>Total Students</span>
                <span class="badge bg-primary rounded-pill">${stats.totalStudents}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>Average Marks</span>
                <span class="badge bg-success rounded-pill">${stats.averageMarks}/100</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>Pass Rate</span>
                <span class="badge bg-info rounded-pill">${stats.passPercentage}%</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>Highest Score</span>
                <span class="badge bg-warning text-dark rounded-pill">${stats.highestMarks}</span>
            </li>
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <span>Lowest Score</span>
                <span class="badge bg-danger rounded-pill">${stats.lowestMarks}</span>
            </li>
        </ul>
    `;
}

// ============================================
// View All Students
// ============================================
async function loadAllStudents() {
    try {
        // Show loading state
        const tbody = document.getElementById('studentTableBody');
        tbody.innerHTML = '<tr><td colspan="6" class="text-center"><span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Loading students...</td></tr>';

        const response = await fetch('/students?limit=100');

        if (!response.ok) {
            throw new Error('Failed to fetch students');
        }

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || 'Error loading students');
        }

        allStudents = result.data || [];

        if (allStudents.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No students found. Add a student to get started.</td></tr>';
            return;
        }

        displayStudents(allStudents);
        console.log('Students loaded successfully:', allStudents.length);

    } catch (error) {
        console.error('Error loading students:', error);
        const tbody = document.getElementById('studentTableBody');
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger">
            <strong>Connection Error</strong><br>
            ${error.message || 'Failed to connect to server. Make sure the server is running on port 3000.'}
        </td></tr>`;
        showAlert('Failed to load students: ' + error.message, 'danger');
    }
}

function displayStudents(students) {
    const tbody = document.getElementById('studentTableBody');

    if (!students || students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No students found</td></tr>';
        return;
    }

    tbody.innerHTML = students.map(student => `
        <tr>
            <td>${student.roll_no}</td>
            <td>${student.name}</td>
            <td>${student.address || '-'}</td>
            <td>${student.marks}</td>
            <td>
                <span class="badge bg-${getGradeBadgeColor(student.grade)}">
                    ${student.grade}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editStudentDirectly(${student.roll_no})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteStudentDirectly(${student.roll_no})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function filterStudents() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const filtered = allStudents.filter(student =>
        student.name.toLowerCase().includes(searchInput) ||
        student.roll_no.toString().includes(searchInput)
    );
    displayStudents(filtered);
}

function getGradeBadgeColor(grade) {
    const colors = {
        'A': 'success',
        'B': 'info',
        'C': 'warning',
        'D': 'warning',
        'F': 'danger'
    };
    return colors[grade] || 'secondary';
}

// ============================================
// Add Student
// ============================================
function addStudent(event) {
    event.preventDefault();

    // Get form values
    const roll_no = document.getElementById('roll').value;
    const name = document.getElementById('name').value;
    const address = document.getElementById('address').value;
    const marks = document.getElementById('marks').value;

    // Clear errors
    document.getElementById('rollError').textContent = '';
    document.getElementById('nameError').textContent = '';
    document.getElementById('addressError').textContent = '';
    document.getElementById('marksError').textContent = '';

    // Validate
    let isValid = true;

    if (!roll_no) {
        document.getElementById('rollError').textContent = 'Roll number is required';
        isValid = false;
    }

    if (!name || name.trim().length === 0) {
        document.getElementById('nameError').textContent = 'Name is required';
        isValid = false;
    }

    if (!marks || marks < 0 || marks > 100) {
        document.getElementById('marksError').textContent = 'Marks must be between 0 and 100';
        isValid = false;
    }

    if (!isValid) {
        showAlert('Please fix validation errors', 'warning');
        return;
    }

    // Submit
    const data = { roll_no: parseInt(roll_no), name, address, marks: parseInt(marks) };

    fetch('/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        if (result.success) {
            showAlert('✅ ' + result.message, 'success');
            document.getElementById('addStudentForm').reset();
            document.getElementById('gradeDisplay').style.display = 'none';
            setTimeout(() => loadAllStudents(), 500);
        } else {
            showAlert(result.message || 'Error adding student', 'danger');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Failed to add student', 'danger');
    });
}

// Show calculated grade as user types
document.addEventListener('input', function(e) {
    if (e.target.id === 'marks') {
        const marks = parseInt(e.target.value);
        if (marks >= 0 && marks <= 100) {
            const grade = calculateGradeFromMarks(marks);
            document.getElementById('calculatedGrade').textContent = grade + ' (' + getGradeDescription(grade) + ')';
            document.getElementById('gradeDisplay').style.display = 'block';
        }
    }
});

function calculateGradeFromMarks(marks) {
    if (marks >= 90) return 'A';
    if (marks >= 80) return 'B';
    if (marks >= 70) return 'C';
    if (marks >= 60) return 'D';
    return 'F';
}

function getGradeDescription(grade) {
    const descriptions = {
        'A': 'Excellent',
        'B': 'Very Good',
        'C': 'Good',
        'D': 'Satisfactory',
        'F': 'Fail'
    };
    return descriptions[grade] || 'N/A';
}

// ============================================
// Edit Student
// ============================================
function editStudentDirectly(rollNo) {
    showSection('edit');
    document.getElementById('editRoll').value = rollNo;
    loadStudentForEdit();
}

async function loadStudentForEdit() {
    const roll = document.getElementById('editRoll').value;

    if (!roll) {
        showAlert('Please enter a roll number', 'warning');
        return;
    }

    try {
        const response = await fetch(`/student/${roll}`);
        const result = await response.json();

        if (!result.success) {
            showAlert(result.message || 'Student not found', 'danger');
            document.getElementById('editStudentForm').style.display = 'none';
            return;
        }

        const student = result.data;
        currentEditRollNo = student.roll_no;

        document.getElementById('editName').value = student.name;
        document.getElementById('editAddress').value = student.address || '';
        document.getElementById('editMarks').value = student.marks;
        document.getElementById('editStudentForm').style.display = 'block';
    } catch (error) {
        console.error('Error:', error);
        showAlert('Failed to load student', 'danger');
        document.getElementById('editStudentForm').style.display = 'none';
    }
}

function updateStudent(event) {
    event.preventDefault();

    if (!currentEditRollNo) {
        showAlert('No student selected', 'danger');
        return;
    }

    const name = document.getElementById('editName').value;
    const address = document.getElementById('editAddress').value;
    const marks = document.getElementById('editMarks').value;

    const data = {};
    if (name) data.name = name;
    if (address) data.address = address;
    if (marks) data.marks = parseInt(marks);

    if (Object.keys(data).length === 0) {
        showAlert('No changes to save', 'warning');
        return;
    }

    fetch(`/update/${currentEditRollNo}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        if (result.success) {
            showAlert('✅ ' + result.message, 'success');
            setTimeout(() => {
                showSection('viewAll');
                loadAllStudents();
            }, 500);
        } else {
            showAlert(result.message || 'Error updating student', 'danger');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Failed to update student', 'danger');
    });
}

function cancelEdit() {
    document.getElementById('editStudentForm').style.display = 'none';
    document.getElementById('editRoll').value = '';
    currentEditRollNo = null;
}

// ============================================
// Delete Student
// ============================================
function deleteStudentDirectly(rollNo) {
    showSection('delete');
    document.getElementById('deleteRoll').value = rollNo;
    loadStudentForDelete();
}

async function loadStudentForDelete() {
    const roll = document.getElementById('deleteRoll').value;

    if (!roll) {
        showAlert('Please enter a roll number', 'warning');
        return;
    }

    try {
        const response = await fetch(`/student/${roll}`);
        const result = await response.json();

        if (!result.success) {
            showAlert(result.message || 'Student not found', 'danger');
            document.getElementById('deleteConfirmation').style.display = 'none';
            return;
        }

        const student = result.data;
        currentEditRollNo = student.roll_no;

        document.getElementById('deleteStudentName').textContent = student.name;
        document.getElementById('deleteStudentRoll').textContent = student.roll_no;
        document.getElementById('deleteStudentMarks').textContent = student.marks;
        document.getElementById('deleteConfirmation').style.display = 'block';
    } catch (error) {
        console.error('Error:', error);
        showAlert('Failed to load student', 'danger');
        document.getElementById('deleteConfirmation').style.display = 'none';
    }
}

function confirmDelete() {
    if (!currentEditRollNo) {
        showAlert('No student selected', 'danger');
        return;
    }

    fetch(`/delete/${currentEditRollNo}`, {
        method: 'DELETE'
    })
    .then(res => res.json())
    .then(result => {
        if (result.success) {
            showAlert('✅ ' + result.message, 'success');
            setTimeout(() => {
                cancelDelete();
                showSection('viewAll');
                loadAllStudents();
            }, 500);
        } else {
            showAlert(result.message || 'Error deleting student', 'danger');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showAlert('Failed to delete student', 'danger');
    });
}

function cancelDelete() {
    document.getElementById('deleteRoll').value = '';
    document.getElementById('deleteConfirmation').style.display = 'none';
    currentEditRollNo = null;
}

// ============================================
// Export Functions
// ============================================
async function exportToCSV() {
    try {
        const response = await fetch('/students?limit=10000');
        const result = await response.json();

        if (!result.success || !result.data || result.data.length === 0) {
            showAlert('No data to export', 'warning');
            return;
        }

        let csv = 'Roll No,Name,Address,Marks,Grade\n';
        result.data.forEach(student => {
            csv += `${student.roll_no},"${student.name}","${student.address || ''}",${student.marks},${student.grade}\n`;
        });

        downloadFile(csv, 'students_export.csv', 'text/csv');
        showAlert('✅ CSV exported successfully', 'success');
    } catch (error) {
        console.error('Error:', error);
        showAlert('Failed to export CSV', 'danger');
    }
}

async function exportToExcel() {
    try {
        const response = await fetch('/students?limit=10000');
        const result = await response.json();

        if (!result.success || !result.data || result.data.length === 0) {
            showAlert('No data to export', 'warning');
            return;
        }

        // Create a simple HTML table that can be opened in Excel
        let html = '<table border="1"><tr>';
        html += '<th>Roll No</th><th>Name</th><th>Address</th><th>Marks</th><th>Grade</th></tr>';

        result.data.forEach(student => {
            html += `<tr><td>${student.roll_no}</td><td>${student.name}</td><td>${student.address || ''}</td><td>${student.marks}</td><td>${student.grade}</td></tr>`;
        });

        html += '</table>';

        downloadFile(html, 'students_export.xlsx', 'application/vnd.ms-excel');
        showAlert('✅ Excel exported successfully', 'success');
    } catch (error) {
        console.error('Error:', error);
        showAlert('Failed to export Excel', 'danger');
    }
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded - Initializing app');

    // Ensure alertContainer exists
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) {
        console.error('Alert container not found!');
    }

    // Show View All section by default
    setTimeout(() => {
        console.log('Loading View All Students section');
        showSection('viewAll');
    }, 100);
});

// Also try to initialize if DOM is already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    console.log('DOM already ready, initializing directly');
    setTimeout(() => {
        if (typeof showSection === 'function') {
            console.log('showSection available, loading View All');
            showSection('viewAll');
        }
    }, 500);
}
