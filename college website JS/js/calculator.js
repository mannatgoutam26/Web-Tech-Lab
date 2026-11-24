// calculator.js - marks calculator on the student portal

var subjects = ["Web Technology", "C++ & Java", "DSD", "ETP", "Engg. Maths III"];
var markIds = ["m1", "m2", "m3", "m4", "m5"];

// give a grade using conditions
function getGrade(percentage) {
  if (percentage >= 90) {
    return "A+";
  } else if (percentage >= 75) {
    return "A";
  } else if (percentage >= 60) {
    return "B";
  } else if (percentage >= 50) {
    return "C";
  } else if (percentage >= 40) {
    return "D";
  } else {
    return "F (Fail)";
  }
}

function showResult(text, type) {
  var result = document.getElementById("calcResult");
  result.innerHTML = text;
  result.className = type;
}

document.getElementById("calcBtn").addEventListener("click", function () {
  var total = 0;

  for (var i = 0; i < markIds.length; i++) {
    var value = document.getElementById(markIds[i]).value;

    // check empty
    if (value === "") {
      showResult("Please enter marks for " + subjects[i] + ".", "error");
      return;
    }

    var marks = Number(value);

    // check range 0 - 100
    if (isNaN(marks) || marks < 0 || marks > 100) {
      showResult("Marks for " + subjects[i] + " must be between 0 and 100.", "error");
      return;
    }

    total = total + marks;
  }

  var percentage = total / markIds.length;
  var grade = getGrade(percentage);

  showResult(
    "<b>Total Marks:</b> " + total + " / 500<br>" +
    "<b>Percentage:</b> " + percentage.toFixed(2) + "%<br>" +
    "<b>Grade:</b> " + grade,
    "success"
  );
});

document.getElementById("clearBtn").addEventListener("click", function () {
  for (var i = 0; i < markIds.length; i++) {
    document.getElementById(markIds[i]).value = "";
  }
  showResult("", "");
});
