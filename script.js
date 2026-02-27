// Signup
function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let pass = document.getElementById("password").value;
    let cpass = document.getElementById("cpassword").value;

    if (name === "" || email === "" || phone === "" || pass === "" || cpass === "") {
        alert("All fields are required");
        return;
    }

    if (pass !== cpass) {
        alert("Passwords do not match");
        return;
    }

    localStorage.setItem("patientName", name);
    localStorage.setItem("patientEmail", email);
    localStorage.setItem("patientPass", pass);

    alert("Signup successful");
    window.location.href = "login.html";
}

// Login
function login() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    let savedEmail = localStorage.getItem("patientEmail");
    let savedPass = localStorage.getItem("patientPass");

    if (email === savedEmail && pass === savedPass) {
        localStorage.setItem("loggedIn", "true");
        alert("Login successful");
        window.location.href = "index.html";
    } else {
        alert("Invalid login details");
    }
}

// Book Appointment
function bookAppointment() {
    let doctor = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;
    let reason = document.getElementById("reason").value;

    if (doctor === "" || date === "" || reason === "") {
        alert("Please fill all details");
        return;
    }

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    appointments.push({ doctor, date, reason });
    localStorage.setItem("appointments", JSON.stringify(appointments));

    alert("Appointment booked");
    loadAppointments();
}

// Load Appointments
function loadAppointments() {
    let list = document.getElementById("appointmentList");
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
    list.innerHTML = "";

    appointments.forEach((a, index) => {
        list.innerHTML += `<p>${a.doctor} - ${a.date} - ${a.reason}</p>`;
    });
}
