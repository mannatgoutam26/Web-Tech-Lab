// portal.js - student portal page

var savedData = sessionStorage.getItem("loggedInStudent");

if (savedData === null) {
  // nobody is logged in, send them to the login page
  window.location.href = "login.html";
} else {
  var student = JSON.parse(savedData);
  var firstName = student.name.split(" ")[0];

  // show the student's details on the page
  document.getElementById("welcome").textContent = "Welcome, " + firstName + "!";
  document.getElementById("sName").textContent = student.name;
  document.getElementById("sRoll").textContent = student.roll;
  document.getElementById("sBranch").textContent = student.branch;
  document.getElementById("sSemester").textContent = student.semester;
  document.getElementById("sEmail").textContent = student.email;
  document.getElementById("sPhoto").src = student.photo;
}

// ---------- Show what is stored in sessionStorage and localStorage ----------
function showStorage() {
  var session = sessionStorage.getItem("loggedInStudent");
  var theme = localStorage.getItem("theme");

  if (session !== null) {
    document.getElementById("sessionValue").textContent = "logged in as roll number " + JSON.parse(session).roll;
  }

  if (theme === null) {
    document.getElementById("localValue").textContent = "theme = light (nothing saved yet)";
  } else {
    document.getElementById("localValue").textContent = "theme = " + theme;
  }
}

showStorage();

// update the localStorage text when the theme button is clicked
document.getElementById("themeBtn").addEventListener("click", showStorage);

// ---------- Logout ----------
document.getElementById("logoutBtn").addEventListener("click", function () {
  var sure = confirm("Are you sure you want to logout?");

  if (sure) {
    sessionStorage.removeItem("loggedInStudent");
    window.location.href = "login.html";
  }
});
