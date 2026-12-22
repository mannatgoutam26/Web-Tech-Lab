<?php
$conn = new mysqli("localhost", "root", "", "college_db");

// Delete
if (isset($_POST["delete"])) {
    $stmt = $conn->prepare("DELETE FROM admissions WHERE id = ?");
    $stmt->bind_param("i", $_POST["id"]);
    $stmt->execute();
}

// Update
$error = "";
if (isset($_POST["update"])) {
    $name   = trim($_POST["student_name"]);
    $roll   = trim($_POST["roll_number"]);
    $email  = trim($_POST["email"]);
    $mobile = trim($_POST["mobile"]);

    if ($name == "" || strlen($name) > 100 || !preg_match("/^[0-9]{1,20}$/", $roll)) {
        $error = "Enter a valid name and roll number.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
        $error = "Enter a valid email address.";
    } elseif (!preg_match("/^[0-9]{10}$/", $mobile)) {
        $error = "Mobile number must be 10 digits.";
    } else {
        $stmt = $conn->prepare("UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, mobile = ?, course = ?, gender = ? WHERE id = ?");
        $stmt->bind_param("ssssssi", $name, $roll, $email, $mobile, $_POST["course"], $_POST["gender"], $_POST["id"]);
        $stmt->execute();
    }
}

// Get the record to edit
$edit = null;
if (isset($_GET["edit"]) && (!isset($_POST["update"]) || $error != "")) {
    $stmt = $conn->prepare("SELECT * FROM admissions WHERE id = ?");
    $stmt->bind_param("i", $_GET["edit"]);
    $stmt->execute();
    $edit = $stmt->get_result()->fetch_assoc();
}

// Read
$result = $conn->query("SELECT * FROM admissions");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Manage Admissions</title>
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

<?php if ($edit) { ?>
  <h2>Edit Record</h2>
  <form method="post">
    <input type="hidden" name="id" value="<?php echo $edit["id"]; ?>">
    <label>Name:</label>
    <input type="text" name="student_name" value="<?php echo htmlspecialchars($edit["student_name"]); ?>" maxlength="100" required>
    <label>Roll Number:</label>
    <input type="text" name="roll_number" value="<?php echo htmlspecialchars($edit["roll_number"]); ?>" pattern="[0-9]{1,20}" required>
    <label>Email:</label>
    <input type="email" name="email" value="<?php echo htmlspecialchars($edit["email"]); ?>" maxlength="100" required>
    <label>Mobile:</label>
    <input type="text" name="mobile" value="<?php echo htmlspecialchars($edit["mobile"]); ?>" pattern="[0-9]{10}" required>
    <label>Course:</label>
    <select name="course">
      <?php foreach (["B.Tech Computer Science", "B.Tech Electronics", "B.Tech Mechanical", "B.Tech Civil"] as $c) { ?>
        <option <?php if ($c == $edit["course"]) echo "selected"; ?>><?php echo $c; ?></option>
      <?php } ?>
    </select>
    <label>Gender:</label>
    <select name="gender">
      <?php foreach (["Male", "Female", "Other"] as $g) { ?>
        <option <?php if ($g == $edit["gender"]) echo "selected"; ?>><?php echo $g; ?></option>
      <?php } ?>
    </select>
    <div class="buttons"><input type="submit" name="update" value="Update"></div>
  </form><br>
<?php } ?>

  <?php if ($error != "") { echo '<div class="error">' . $error . '</div><br>'; } ?>
  <h2>Admission Records</h2>
  <div class="table-scroll">
  <table>
    <tr><th>ID</th><th>Name</th><th>Roll No.</th><th>Email</th><th>Mobile</th><th>Course</th><th>Gender</th><th>Actions</th></tr>
    <?php while ($row = $result->fetch_assoc()) { ?>
    <tr>
      <?php foreach ($row as $value) { ?>
        <td><?php echo htmlspecialchars($value); ?></td>
      <?php } ?>
      <td>
        <a href="admin_admissions.php?edit=<?php echo $row["id"]; ?>">Edit</a>
        <form method="post" class="inline-form" onsubmit="return confirm('Delete this record?');">
          <input type="hidden" name="id" value="<?php echo $row["id"]; ?>">
          <input type="submit" name="delete" value="Delete">
        </form>
      </td>
    </tr>
    <?php } ?>
  </table>
  </div>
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
