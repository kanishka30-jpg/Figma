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
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Blossom Fest - Saveetha</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', sans-serif;
    background: #faf7ff;
    color: #40345b;
    padding: 30px 15px;
}

.main-title {
    text-align: center;
    color: #7654a8;
    font-size: 32px;
    letter-spacing: 2px;
}

.subtitle {
    text-align: center;
    color: #9b8bad;
    margin: 10px 0 35px;
}

.container {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 22px;
}

.screen {
    width: 255px;
    min-height: 550px;
    padding: 20px;
    border-radius: 28px;
    background: white;
    box-shadow: 0 10px 35px #c7b6dc55;
    transition: 0.3s;
}

.screen:hover {
    transform: translateY(-8px);
}

.header {
    background: #f0e9ff;
    padding: 15px 8px;
    border-radius: 17px;
    text-align: center;
    color: #7654a8;
    font-size: 12px;
    font-weight: bold;
    line-height: 1.8;
    margin-bottom: 30px;
}

.header span {
    color: #e77ca9;
}

.logo {
    font-size: 24px;
}

.screen1 {
    background: linear-gradient(160deg,#fce5f0,#e8ddff);
}

.screen1 .welcome {
    text-align: center;
    margin-top: 65px;
}

.welcome .emoji {
    font-size: 55px;
    margin-bottom: 20px;
}

.welcome h2 {
    font-size: 31px;
    color: #7551a5;
    line-height: 1.3;
}

.welcome h2 span {
    color: #e77ca9;
}

.welcome p {
    color: #82718f;
    font-size: 14px;
    line-height: 1.8;
    margin: 20px 0;
}

button {
    width: 100%;
    border: none;
    padding: 14px;
    margin-top: 12px;
    border-radius: 25px;
    background: #9672c7;
    color: white;
    font-weight: bold;
    font-size: 14px;
    cursor: pointer;
    transition: 0.3s;
}

button:hover {
    background: #e77ca9;
    transform: scale(1.03);
}

.login {
    background: white;
    color: #865eaf;
    border: 1px solid #bda4df;
}

.screen2 {
    background: #fff0f6;
}

.screen2 h2 {
    text-align: center;
    color: #bc6793;
    font-size: 28px;
    margin-bottom: 8px;
}

.description {
    text-align: center;
    color: #a17c94;
    font-size: 13px;
    margin-bottom: 23px;
}

.event {
    background: white;
    padding: 13px;
    margin-bottom: 12px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow: 0 3px 10px #e6c5d455;
}

.event-icon {
    width: 38px;
    height: 38px;
    background: #f5e7ff;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-size: 20px;
}

.event h3 {
    font-size: 13px;
    color: #72518e;
}

.event p {
    font-size: 10px;
    color: #aa91ad;
    margin-top: 4px;
}

.screen3 {
    background: #eaf5ff;
}

.screen3 .header {
    background: #dcecff;
}

.screen3 h2 {
    text-align: center;
    font-size: 26px;
    color: #4778a9;
}

.screen3 .description {
    color: #7799b8;
    margin: 10px 0 20px;
}

.screen3 label {
    display: block;
    font-size: 13px;
    font-weight: bold;
    margin-top: 15px;
    color: #476b92;
}

.screen3 input,
.screen3 select {
    width: 100%;
    padding: 12px;
    border: 1px solid #c7dff4;
    background: white;
    border-radius: 12px;
    margin-top: 6px;
    outline: none;
    font-size: 12px;
}

.screen3 input:focus,
.screen3 select:focus {
    border-color: #7ba9db;
    box-shadow: 0 0 5px #a6c8ee;
}

.screen3 button {
    background: #6598c8;
    margin-top: 25px;
}

.screen4 {
    background: linear-gradient(160deg,#e7f9f0,#dceaff);
    text-align: center;
}

.screen4 .header {
    background: #d9f1e8;
}

.success {
    font-size: 75px;
    margin-top: 75px;
}

.screen4 h2 {
    font-size: 29px;
    color: #579d82;
    margin: 20px 0;
}

.screen4 p {
    color: #688d83;
    line-height: 1.9;
    font-size: 14px;
}

.screen4 button {
    background: #65a78c;
    margin-top: 35px;
}

footer {
    text-align: center;
    color: #a99bb7;
    margin-top: 35px;
    font-size: 12px;
}

@media(max-width:600px) {
    .container {
        flex-direction: column;
        align-items: center;
    }

    .screen {
        width: 290px;
    }

    .main-title {
        font-size: 24px;
    }
}
</style>
</head>

<body>

<h1 class="main-title">✿ BLOSSOM FEST ✿</h1>

<p class="subtitle">
Saveetha Engineering College | 2026-27
</p>

<div class="container">

<!-- SCREEN 1 -->

<div class="screen screen1">

    <div class="header">
        <div class="logo">✿ SAVEETHA</div>
        ENGINEERING COLLEGE
        <br>
        <span>AUTONOMOUS</span>
    </div>

    <div class="welcome">

        <div class="emoji">🌷</div>

        <h2>
            Welcome to
            <br>
            <span>Blossom Fest!</span>
        </h2>

        <p>
            Celebrate creativity, talent,
            friendship and unforgettable
            college memories.
        </p>

        <button onclick="goTo('events')">
            Explore Events →
        </button>

        <button class="login" onclick="goTo('registration')">
            Register Now
        </button>

    </div>
</div>

<!-- SCREEN 2 -->

<div class="screen screen2" id="events">

    <div class="header">
        <div class="logo">✿ SAVEETHA</div>
        ENGINEERING COLLEGE
        <br>
        <span>AUTONOMOUS</span>
    </div>

    <h2>Our Events</h2>

    <p class="description">
        Discover your favourite activities!
    </p>

    <div class="event">
        <div class="event-icon">🔍</div>
        <div>
            <h3>Treasure Hunt</h3>
            <p>Find clues and win!</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">💻</div>
        <div>
            <h3>Tech War</h3>
            <p>Show your technical skills</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">⚡</div>
        <div>
            <h3>Circuit Circus</h3>
            <p>Explore electronics</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">🎯</div>
        <div>
            <h3>Skill Events</h3>
            <p>Show your creativity</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">🏆</div>
        <div>
            <h3>Sports Events</h3>
            <p>Play and achieve</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">🎵</div>
        <div>
            <h3>Music Event</h3>
            <p>Feel the rhythm</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">💃</div>
        <div>
            <h3>Flash Mob</h3>
            <p>Dance together</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">🎤</div>
        <div>
            <h3>Debate Clubs</h3>
            <p>Express your ideas</p>
        </div>
    </div>

    <div class="event">
        <div class="event-icon">🤝</div>
        <div>
            <h3>Meet and Greet</h3>
            <p>Make new connections</p>
        </div>
    </div>

    <button onclick="goTo('registration')">
        Join the Fest →
    </button>

</div>

<!-- SCREEN 3 -->

<div class="screen screen3" id="registration">

    <div class="header">
        <div class="logo">✿ SAVEETHA</div>
        ENGINEERING COLLEGE
        <br>
        <span>AUTONOMOUS</span>
    </div>

    <h2>Join Our Fest!</h2>

    <p class="description">
        Complete your registration below.
    </p>

    <form onsubmit="registerEvent(event)">

        <label>Full Name</label>
        <input type="text"
        placeholder="Enter your name" required>

        <label>Register Number</label>
        <input type="text"
        placeholder="Enter register number" required>

        <label>Email Address</label>
        <input type="email"
        placeholder="Enter email" required>

        <label>Choose Your Event</label>

        <select required>
            <option value="">Select Event</option>
            <option>Treasure Hunt</option>
            <option>Tech War</option>
            <option>Circuit Circus</option>
            <option>Skill Events</option>
            <option>Sports Events</option>
            <option>Music Event</option>
            <option>Flash Mob</option>
            <option>Debate Clubs</option>
            <option>Meet and Greet</option>
        </select>

        <button type="submit">
            Submit Registration
        </button>

    </form>
</div>

<!-- SCREEN 4 -->

<div class="screen screen4" id="thankyou">

    <div class="header">
        <div class="logo">✿ SAVEETHA</div>
        ENGINEERING COLLEGE
        <br>
        <span>AUTONOMOUS</span>
    </div>

    <div class="success">🌸</div>

    <h2>Thank You!</h2>

    <p>
        Your registration
        is successful!
        <br><br>
        We are excited to see you
        at Blossom Fest.
        <br><br>
        Make beautiful memories!
    </p>

    <button onclick="goTo('events')">
        Explore Events
    </button>

</div>

</div>

<footer>
    © 2026-27 Saveetha Engineering College
    <br><br>
    Designed with Creativity ✿
</footer>

<script>

function goTo(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

function registerEvent(event) {

    event.preventDefault();

    alert("Your registration is successful!");

    goTo("thankyou");
}

</script>

</body>
</html>
```
# OUTPUT:
<img width="1895" height="880" alt="Screenshot 2026-12-10 100326" src="https://github.com/user-attachments/assets/2bb5ff37-8e77-4003-9b74-d8965a4a1a30" />
<img width="1830" height="893" alt="Screenshot 2026-12-10 100339" src="https://github.com/user-attachments/assets/99f2fd7d-55d0-4dbe-ba14-80025ba7c73d" />

# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
