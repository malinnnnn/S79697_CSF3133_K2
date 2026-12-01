/*
 * PART 1: IDENTIFIED ERRORS IN GIVEN CODE
 * Error 1 (lab6_exerB.html, Line 9): onsubmit="checkMark()" is missing 'return', causing the form to submit and reload the page immediately.
 * Error 2 (lab6_exerB.html, Line 17): onclick="showtable()" uses lowercase 't', which does not match function showTable() in grade.js.
 * Error 3 (lab6_exerB.html, Line 19): <script src="grades.js"> links to the wrong filename; the actual file is named grade.js.
 * Error 4 (grade.js, Line 5): if (name = "") uses single '=' (assignment) instead of '===' (comparison), clearing the name and evaluating to false.
 * Error 5 (grade.js, Line 9): isNan(mark) is misspelled; the built-in JavaScript function is isNaN(mark) with a capital 'N'.
 * Error 6 (grade.js, Line 14): if (mark < 0 && mark > 100) uses logical AND (&&) instead of OR (||), which can never be true simultaneously.
 * Error 7 (grade.js, Line 28): document.getElementByID("result") has a capital 'D'; it must be getElementById("result").
 * Error 8 (grade.js, Line 30): style.colour uses British spelling; CSS DOM property requires American spelling style.color.
 * Error 9 (grade.js, Line 31): checkMark() returns true at the end, allowing the form to submit and refresh the page, erasing the result.
 * Error 10 (grade.js, Line 38): Loop starts at let i = 1 instead of i = 0, skipping the first grade ("A", "80-100").
 * Error 11 (grade.js, Line 42): .innerHtml has incorrect capitalization; the DOM property must be .innerHTML.
 */

// Function to validate inputs, calculate grade, and display result with timestamp
function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let mark = document.forms["gradeForm"]["mark"].value.trim();

  // Check for empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Check for empty mark (Part 2, Step 5)
  if (mark === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check if mark is a valid number
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  // Convert mark to integer and validate 0-100 range
  mark = parseInt(mark);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine grade and text color based on mark (Part 2, Step 6)
  let grade;
  let gradeColor;

  if (mark >= 80) {
    grade = "A";
    gradeColor = "green";
  } else if (mark >= 65) {
    grade = "B";
    gradeColor = "green";
  } else if (mark >= 50) {
    grade = "C";
    gradeColor = "orange";
  } else {
    grade = "F";
    gradeColor = "red";
  }

  // Display grade result and apply color
  let resultElement = document.getElementById("result");
  resultElement.innerHTML = name + " got grade " + grade;
  resultElement.style.color = gradeColor;

  // Display date and time checked below the result (Part 2, Step 8)
  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  // Return false to prevent page reload so output stays visible
  return false;
}

// Function to generate a random whole number from 0 to 100 (Part 2, Step 7)
function generateRandomMark() {
  let randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Function to display all four grades in a formatted HTML table
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

  // Start loop at index 0 to include Grade A
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}
