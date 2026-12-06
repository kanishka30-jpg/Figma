# Ex09 Event Registration Web Application
# Date: 06-12-2026
# AIM:
To design, develop and deploy a web application for event registration.

# DESIGN STEPS:
## Step 1:
Create a new frame.

## Step 2:
Select any one preset size of your choice.

## Step 3:
Select the shapes you need.

## Step 4:
Import images as needed.

## Step 5:
Create pages based on your need and link them.

## Step 6:
Validate the HTML and CSS code.

## Step 6:
Publish the website in the given URL.

# DESIGN TOOL:
Figma

# CODE:
index.html
```
<!DOCTYPE html>
<html>
<head>
    <title>Innovex 2026 Registration</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>Innovex 2026 - Event Registration</h1>
    <p class="welcome">Hello! Reserve your spot for the biggest campus event.</p>

    <div class="container">
        <h2>About the Event</h2>
        <p><b>Event Name:</b> Innovex 2026</p>
        <p><b>Date:</b> 22 December 2026</p>
        <p><b>Venue:</b> Main Seminar Hall</p>
        <p><b>Description:</b> A day of innovation, coding battles, project demos and fun games.</p>

        <hr>

        <h2>Sign Up Here</h2>

        <form id="registerForm">
            <label>Full Name:</label>
            <input type="text" id="studentName" placeholder="Type your full name" required>

            <label>Roll Number:</label>
            <input type="text" id="registerNumber" placeholder="Type your roll number" required>

            <label>Department:</label>
            <input type="text" id="department" placeholder="Eg: AIML, CSE, ECE" required>

            <label>Email Address:</label>
            <input type="email" id="email" placeholder="Type your email address" required>

            <label>Mobile Number:</label>
            <input type="tel" id="phone" placeholder="Type your mobile number" required>

            <label>Choose Event:</label>
            <select id="event" required>
                <option value="">Select an event</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Project Expo">Project Expo</option>
                <option value="Tech Quiz">Tech Quiz</option>
                <option value="Gaming Arena">Gaming Arena</option>
            </select>

            <button type="submit">Submit Registration</button>
        </form>

        <p id="message"></p>
    </div>

    <footer>
        <p>Designed by KANISHKA M | B.E</p>
    </footer>

    <script src="script.js"></script>
</body>
</html>
```
style.css
```
body {
    margin: 0;
    font-family: Verdana, sans-serif;
    font-size: 13px;
    background-color: #e6f7f5;
}
h1 {
    background-color: #00796b;
    color: #ffffff;
    text-align: center;
    margin: 0;
    padding: 10px;
    font-size: 22px;
    letter-spacing: 1px;
}
.welcome {
    text-align: center;
    font-size: 13px;
    color: #004d40;
    margin: 8px 0;
}
.container {
    background-color: #ffffff;
    width: 90%;
    max-width: 480px;
    margin: 0 auto 8px;
    padding: 8px 20px 12px;
    border-radius: 12px;
    border-top: 4px solid #ff9800;
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.18);
}
h2 {
    color: #00796b;
    text-align: center;
    font-size: 17px;
    margin: 6px 0;
}
.container p {
    margin: 3px 0;
}
hr {
    margin: 6px 0;
}
label {
    display: block;
    margin-top: 6px;
    color: #004d40;
    font-weight: bold;
    font-size: 12px;
}
input, select {
    width: 100%;
    padding: 5px 8px;
    margin-top: 2px;
    border: 1px solid #80cbc4;
    border-radius: 6px;
    box-sizing: border-box;
    background-color: #f5fffd;
    font-size: 12px;
}
input:focus, select:focus {
    outline: none;
    border-color: #ff9800;
}
button {
    width: 100%;
    margin-top: 10px;
    padding: 8px;
    background-color: #ff9800;
    color: #ffffff;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: bold;
    cursor: pointer;
}
button:hover {
    background-color: #e68900;
}
#message {
    text-align: center;
    color: #00796b;
    font-weight: bold;
}
footer {
    background-color: #004d40;
    color: #ffffff;
    text-align: center;
    padding: 6px;
    font-size: 12px;
}
footer p {
    margin: 0;
}
```
script.js
```
document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("studentName").value;
    const dept = document.getElementById("department").value;
    const event = document.getElementById("event").value;

    document.getElementById("message").textContent =
        "Registration successful! " + name + " (" + dept + ") has joined " + event + ".";

    this.reset();
});
```
# OUTPUT:
<img width="1890" height="867" alt="event registration" src="https://github.com/user-attachments/assets/d4968244-753d-4fea-91c3-afc38d75e7cf" />
<img width="1893" height="883" alt="event reg2" src="https://github.com/user-attachments/assets/a12b9c26-6686-4b1c-bbb8-981ebc0cfaf7" />

# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
