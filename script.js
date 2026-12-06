document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("studentName").value;
    const dept = document.getElementById("department").value;
    const event = document.getElementById("event").value;

    document.getElementById("message").textContent =
        "Registration successful! " + name + " (" + dept + ") has joined " + event + ".";

    this.reset();
});