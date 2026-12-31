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
// Student Login Function
function loginStudent(event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email && password) {
        alert("Welcome to EduCloud!");
    } else {
        alert("Please enter your details!");
    }
}
const assignmentForm = document.getElementById("assignmentForm");

if (assignmentForm) {
    assignmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const file = document.getElementById("assignmentFile").files[0];
        const message = document.getElementById("assignmentMessage");

        if (!file) {
            message.textContent = "Please select a file.";
            return;
        }

        message.textContent =
            "Assignment selected successfully! Cloud upload will be enabled after GCP integration.";

        assignmentForm.reset();
    });
}
// Course Enrollment
const enrollmentForm = document.getElementById("enrollmentForm");

if (enrollmentForm) {
    enrollmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("enrollName").value;
        const course = document.getElementById("courseName").value;

        document.getElementById("enrollmentMessage").textContent =
            name + ", you have selected " + course + " successfully!";

        enrollmentForm.reset();
    });
}
// Student Feedback
const feedbackForm = document.getElementById("feedbackForm");

if (feedbackForm) {
    feedbackForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("feedbackName").value;
        const feedback = document.getElementById("feedbackText").value;

        document.getElementById("feedbackMessage").textContent =
            "Thank you, " + name + ", for your feedback!";

        feedbackForm.reset();
    });
}
// Contact Us Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value;

        document.getElementById("contactResponse").textContent =
            "Thank you, " + name + "! Your message has been received.";

        contactForm.reset();
    });
}
// Connect login form
const loginForm = document.querySelector("#login form");

loginForm.addEventListener("submit", studentLogin);
