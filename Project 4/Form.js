
let students = JSON.parse(localStorage.getItem("addstudents")) || [];

let courses = JSON.parse(localStorage.getItem("allusers")) || [];

document.getElementById("student_counter").innerHTML = students.length;
 document.getElementById("course_counter").innerHTML = courses.length;