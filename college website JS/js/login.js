// login.js - JavaScript based student login
// NOTE: Passwords in JavaScript are NOT secure. This is for classroom demo only.

// Array of objects: predefined student records
const students = [
  { roll: "2512018", password: "12345", name: "Student Sharma", branch: "Computer Science", semester: "3rd", email: "student.sharma@gmail.com", photo: "images/student1.jpg" },
  { roll: "2512019", password: "23456", name: "Riya Gupta", branch: "Computer Science", semester: "3rd", email: "riya.gupta@gmail.com", photo: "images/student.png" },
  { roll: "2512020", password: "34567", name: "Kabir Singh", branch: "Electronics", semester: "3rd", email: "kabir.singh@gmail.com", photo: "images/student.png" }
];

function showMessage(text, type) {
  var message = document.getElementById("message");
  message.textContent = text;
  message.className = type;
}

document.getElementById("loginBtn").addEventListener("click", function () {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  // check empty fields
  if (username === "" || password === "") {
    showMessage("Please enter both roll number and password.", "error");
    return;
  }

  // find a student with matching roll number and password
  const student = students.find(s => s.roll === username && s.password === password);

  if (student) {
    // save student details for this tab session, then go to the portal
    sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
    window.location.href = "student-portal.html";
  } else {
    showMessage("Invalid roll number or password.", "error");
  }
});
