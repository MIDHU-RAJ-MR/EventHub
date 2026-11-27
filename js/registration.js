var registrationPrefix = "REG";

const eventDropdown = document.getElementById("selectedEvent");

if (eventDropdown) {
    for (let i = 0; i < events.length; i++) {
        const option = document.createElement("option");
        option.value = events[i].name;
        option.textContent = events[i].name;
        eventDropdown.appendChild(option);
    }

    const urlParams = new URLSearchParams(window.location.search);
    const eventId = Number(urlParams.get("event"));

    if (eventId) {
        for (let i = 0; i < events.length; i++) {
            if (events[i].id === eventId) {
                eventDropdown.value = events[i].name;
                break;
            }
        }
    }
}

function registerParticipant(event) {
    event.preventDefault();

    let isValid = true;

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');
    const department = document.getElementById("department").value;
    const year = document.getElementById("year").value;
    const selectedEvent = document.getElementById("selectedEvent").value;
    const comments = document.getElementById("comments").value.trim();
    const interests = document.querySelectorAll('input[name="interest"]:checked');
    const successBox = document.getElementById("successMessage");

    const errorFields = document.getElementsByClassName("error-msg");
    for (let i = 0; i < errorFields.length; i++) {
        errorFields[i].textContent = "";
    }

    successBox.style.display = "none";

    if (name.length < 3) {
        document.getElementById("nameError").textContent =
            "Name must contain at least 3 characters.";
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").textContent =
            "Enter a valid email address.";
        isValid = false;
    }

    if (!/^\d{10}$/.test(mobile)) {
        document.getElementById("mobileError").textContent =
            "Mobile number must contain exactly 10 digits.";
        isValid = false;
    }

    if (!gender) {
        document.getElementById("genderError").textContent =
            "Please select your gender.";
        isValid = false;
    }

    if (department === "") {
        document.getElementById("departmentError").textContent =
            "Please select your department.";
        isValid = false;
    }

    if (year === "") {
        document.getElementById("yearError").textContent =
            "Please select your year of study.";
        isValid = false;
    }

    if (selectedEvent === "") {
        document.getElementById("eventError").textContent =
            "Please select an event.";
        isValid = false;
    }

    if (interests.length === 0) {
        document.getElementById("interestError").textContent =
            "Select at least one area of interest.";
        isValid = false;
    }

    if (!isValid) {
        for (let i = 0; i < errorFields.length; i++) {
            if (errorFields[i].textContent !== "") {
                errorFields[i].scrollIntoView({ behavior: "smooth", block: "center" });
                break;
            }
        }
        return;
    }

    let selectedInterests = [];
    for (let i = 0; i < interests.length; i++) {
        selectedInterests.push(interests[i].value);
    }

    let registrations = [];
    try {
        registrations = JSON.parse(localStorage.getItem("registrations")) || [];
        if (!Array.isArray(registrations)) {
            registrations = [];
        }
    } catch (err) {
        registrations = [];
    }

    const registration = {
        id: registrationPrefix + Date.now().toString().slice(-5) + (registrations.length + 1),
        name: name,
        email: email,
        mobile: mobile,
        gender: gender.value,
        department: department,
        year: year,
        selectedEvent: selectedEvent,
        interests: selectedInterests,
        comments: comments,
        date: new Date().toLocaleDateString(),
        status: "Registered"
    };

    registrations.push(registration);
    localStorage.setItem("registrations", JSON.stringify(registrations));

    successBox.innerHTML = `
        <h3>Registration Successful!</h3>
        <p><strong>Registration ID:</strong> ${registration.id}</p>
        <p><strong>Name:</strong> ${registration.name}</p>
        <p><strong>Email:</strong> ${registration.email}</p>
        <p><strong>Mobile:</strong> ${registration.mobile}</p>
        <p><strong>Department &amp; Year:</strong> ${registration.department} (${registration.year})</p>
        <p><strong>Selected Event:</strong> ${registration.selectedEvent}</p>
        <p><strong>Areas of Interest:</strong> ${registration.interests.join(", ")}</p>
        <p><strong>Registration Date:</strong> ${registration.date}</p>
    `;
    successBox.style.display = "block";
    successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });

    document.getElementById("registrationForm").reset();

    if (typeof displayRegistrations === "function") {
        displayRegistrations();
    }
    if (typeof updateDashboard === "function") {
        updateDashboard();
    }
}
