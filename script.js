// EduCloud E-Learning Platform

// Welcome message
window.addEventListener("load", function () {
    console.log("Welcome to EduCloud!");
});

// Course information
const courses = [
    "Python Programming",
    "Web Development",
    "Cloud Computing"
];

// Display available courses
function showCourses() {
    console.log("Available Courses:");

    courses.forEach(function(course) {
        console.log(course);
    });
}

showCourses();

// Student login demonstration
function studentLogin(event) {
    event.preventDefault();

    const email = document.querySelector(
        'input[type="email"]'
    ).value;

    const password = document.querySelector(
        'input[type="password"]'
    ).value;

    if (email === "" || password === "") {
        alert("Please enter email and password.");
    } else {
        alert("Welcome to EduCloud! Login demo successful.");
    }
}

// Connect login form
const loginForm = document.querySelector("#login form");

loginForm.addEventListener("submit", studentLogin);
