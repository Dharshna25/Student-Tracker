// Toggle menu
function toggleMenu() {
    let menu = document.getElementById("menu");
    menu.style.display = menu.style.display === "block" ? "none" : "block";
}

// Show sections
function showSection(section) {
    document.querySelectorAll(".section").forEach(div => div.style.display = "none");
    document.getElementById(section).style.display = "block";
}

// ➕ Add Student
async function addStudent() {
    const data = {
        roll_no: document.getElementById("roll").value,
        name: document.getElementById("name").value,
        address: document.getElementById("address").value,
        marks: document.getElementById("marks").value
    };

    const res = await fetch("/add", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });

    alert("✅ Student Added Successfully");
}

// 🔍 View Student (Table)
async function getStudent() {
    const roll = document.getElementById("searchRoll").value;

    const res = await fetch(`/student/${roll}`);
    const data = await res.json();

    let rows = "";
    data.forEach(s => {
        rows += `<tr>
            <td>${s.roll_no}</td>
            <td>${s.name}</td>
            <td>${s.address}</td>
            <td>${s.marks}</td>
        </tr>`;
    });

    document.querySelector("#table tbody").innerHTML = rows;
}

// ❌ Confirm Delete
function confirmDelete() {
    let roll = document.getElementById("deleteRoll").value;

    if (confirm("Are you sure to delete this student?")) {
        deleteStudent(roll);
    }
}

// ❌ Delete Student
async function deleteStudent(roll) {
    await fetch(`/delete/${roll}`, { method: "DELETE" });
    alert("❌ Student Deleted");
}