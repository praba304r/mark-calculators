function calculateMarks() {

    let name = document.getElementById("studentName").value;

    let mark1 = Number(document.getElementById("mark1").value);
    let mark2 = Number(document.getElementById("mark2").value);
    let mark3 = Number(document.getElementById("mark3").value);
    let mark4 = Number(document.getElementById("mark4").value);
    let mark5 = Number(document.getElementById("mark5").value);

    // Calculate total
    let total = mark1 + mark2 + mark3 + mark4 + mark5;

    // Calculate percentage
    let percentage = total / 5;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Pass or Fail
    let status;

    if (mark1 >= 35 &&
        mark2 >= 35 &&
        mark3 >= 35 &&
        mark4 >= 35 &&
        mark5 >= 35) {

        status = "PASS";

    } else {
        status = "FAIL";
    }

    // Display result
    document.getElementById("nameResult").innerHTML =
        "Student Name: " + name;

    document.getElementById("totalResult").innerHTML =
        "Total Marks: " + total + " / 500";

    document.getElementById("percentageResult").innerHTML =
        "Percentage: " + percentage.toFixed(2) + "%";

    document.getElementById("gradeResult").innerHTML =
        "Grade: " + grade;

    document.getElementById("statusResult").innerHTML =
        "Status: " + status;
}
