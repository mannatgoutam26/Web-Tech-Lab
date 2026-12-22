<?php
if ($_SERVER["REQUEST_METHOD"] != "POST") {
    header("Location: admission.html");
    exit;
}

$name   = trim($_POST["student_name"] ?? "");
$roll   = trim($_POST["roll_number"] ?? "");
$email  = trim($_POST["email"] ?? "");
$mobile = trim($_POST["mobile"] ?? "");
$course = $_POST["course"] ?? "";
$gender = $_POST["gender"] ?? "";
$dob     = $_POST["dob"] ?? "";
$address = trim($_POST["address"] ?? "");
$hobbies = implode(", ", $_POST["hobbies"] ?? []);

$error = "";
if ($name == "" || $roll == "" || $course == "" || $gender == "" || $dob == "" || $address == "") {
    $error = "Please fill all the required fields.";
} elseif (strlen($name) > 100 || !preg_match("/^[0-9]{1,20}$/", $roll)) {
    $error = "Enter a valid name and roll number.";
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
    $error = "Enter a valid email address.";
} elseif (!preg_match("/^[0-9]{10}$/", $mobile)) {
    $error = "Mobile number must be 10 digits.";
}

if ($error == "") {
    $conn = new mysqli("localhost", "root", "", "college_db");
    $stmt = $conn->prepare("INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssss", $name, $roll, $email, $mobile, $course, $gender);
    $stmt->execute();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Admission Result</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

<div id="header">
  <div id="top">
    <img src="images/logo.png" alt="College Logo" class="logo">
    <h1>Government College of Engineering &amp; Technology Jammu</h1>
  </div>
  <button id="menuBtn" type="button">&#9776; Menu</button>
  <div id="nav">
    <a href="index.html">Home</a>
    <a href="faculty.html">Faculty</a>
    <a href="students.html">Students</a>
    <a href="gallery.html">Photo Gallery</a>
    <a href="admission.html">Student Admission Form</a>
    <a href="login.html">Student Login</a>
    <button id="themeBtn" type="button">Dark Mode</button>
  </div>
</div>

<div id="content">
  <h2>Admission Result</h2>

<?php if ($error != "") { ?>
  <div class="error"><?php echo $error; ?></div>
  <p><a href="admission.html">Back to form</a></p>
<?php } else { ?>
  <div class="success">Form submitted successfully.</div>
  <table>
    <tr><td>Name</td><td><?php echo htmlspecialchars($name); ?></td></tr>
    <tr><td>Roll Number</td><td><?php echo htmlspecialchars($roll); ?></td></tr>
    <tr><td>Email</td><td><?php echo htmlspecialchars($email); ?></td></tr>
    <tr><td>Mobile</td><td><?php echo htmlspecialchars($mobile); ?></td></tr>
    <tr><td>Course</td><td><?php echo htmlspecialchars($course); ?></td></tr>
    <tr><td>Gender</td><td><?php echo htmlspecialchars($gender); ?></td></tr>
    <tr><td>Date of Birth</td><td><?php echo htmlspecialchars($dob); ?></td></tr>
    <tr><td>Hobbies</td><td><?php echo htmlspecialchars($hobbies); ?></td></tr>
    <tr><td>Address</td><td><?php echo htmlspecialchars($address); ?></td></tr>
  </table>
  <p><a href="admin_admissions.php">View all records</a></p>
<?php } ?>
</div>

<div id="footer">
  <p>Government College of Engineering &amp; Technology Jammu, Jammu and Kashmir</p>
  <p>Email: info@gcet.com | Phone: 87653XXXXX</p>
  <p>&copy; 2026 Government College of Engineering &amp; Technology Jammu</p>
</div>
<button id="topBtn" type="button">&#8593; Top</button>
<script src="js/script.js"></script>
</body>
</html>
