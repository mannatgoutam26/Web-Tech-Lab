// validation.js - admission form validation

var form = document.getElementById("admissionForm");
var formMessage = document.getElementById("formMessage");

// simple email format check: text@text.text
function isValidEmail(email) {
  var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// mobile must be exactly 10 digits
function isValidMobile(mobile) {
  var pattern = /^[0-9]{10}$/;
  return pattern.test(mobile);
}

form.addEventListener("submit", function (event) {
  var name = document.getElementById("fullName").value.trim();
  var email = document.getElementById("email").value.trim();
  var dob = document.getElementById("dob").value;
  var mobile = document.getElementById("mobile").value.trim();
  var course = document.getElementById("course").value;
  var address = document.getElementById("address").value.trim();
  var gender = document.querySelector('input[name="gender"]:checked');

  var roll = document.getElementById("rollNumber").value.trim();

  var errors = [];

  if (name === "") {
    errors.push("Name is required.");
  }

  if (!/^[0-9]{1,20}$/.test(roll)) {
    errors.push("Roll number is required (digits only).");
  }

  if (email === "") {
    errors.push("Email is required.");
  } else if (!isValidEmail(email)) {
    errors.push("Enter a valid email address (example: name@gmail.com).");
  }

  if (dob === "") {
    errors.push("Date of birth is required.");
  }

  if (mobile === "") {
    errors.push("Mobile number is required.");
  } else if (!isValidMobile(mobile)) {
    errors.push("Mobile number must contain exactly 10 digits.");
  }

  if (gender === null) {
    errors.push("Please select a gender.");
  }

  if (course === "") {
    errors.push("Please select a course.");
  }

  if (address === "") {
    errors.push("Address is required.");
  }

  if (errors.length > 0) {
    event.preventDefault();   // stop the form only if there are errors

    // show all the errors as a list
    var html = "<ul>";
    for (var i = 0; i < errors.length; i++) {
      html = html + "<li>" + errors[i] + "</li>";
    }
    html = html + "</ul>";
    formMessage.innerHTML = html;
    formMessage.className = "error";
  }
  // no errors: the form is sent to process_admission.php
});

// Reset button clears everything
document.getElementById("resetBtn").addEventListener("click", function () {
  form.reset();
  formMessage.textContent = "";
  formMessage.className = "";
  document.getElementById("courseNote").textContent = "";
});

// change event: show the selected course
document.getElementById("course").addEventListener("change", function () {
  var note = document.getElementById("courseNote");
  if (this.value === "") {
    note.textContent = "";
  } else {
    note.textContent = "You selected: " + this.value;
  }
});
