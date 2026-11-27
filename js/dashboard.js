var defaultStatus = "Registered";

function getRegistrations() {
    try {
        const stored = JSON.parse(localStorage.getItem("registrations"));
        return Array.isArray(stored) ? stored : [];
    } catch (err) {
        return [];
    }
}

function displayRegistrations() {
    const registrations = getRegistrations();
    const table = document.getElementById("registrationTable");
    const emptyMessage = document.getElementById("emptyMessage");

    if (!table) {
        return;
    }

    table.innerHTML = "";

    for (let i = 0; i < registrations.length; i++) {
        const reg = registrations[i];
        const statusClass = reg.status === defaultStatus ? "status-registered" : "status-cancelled";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${reg.id}</td>
            <td>${reg.name}</td>
            <td>${reg.email}</td>
            <td>${reg.selectedEvent}</td>
            <td>${reg.date}</td>
            <td><span class="status-badge ${statusClass}">${reg.status}</span></td>
            <td>
                <button type="button" class="table-btn btn-view" onclick="viewRegistration('${reg.id}')">
                    View Details
                </button>
                ${
                    reg.status === defaultStatus
                        ? `<button type="button" class="table-btn btn-cancel" onclick="cancelRegistration('${reg.id}')">
                               Cancel
                           </button>`
                        : ""
                }
            </td>
        `;

        table.appendChild(row);
    }

    if (emptyMessage) {
        if (registrations.length === 0) {
            emptyMessage.innerText = "No registrations available.";
            emptyMessage.style.display = "block";
        } else {
            emptyMessage.innerText = "";
            emptyMessage.style.display = "none";
        }
    }
}

function findEventByName(eventName) {
    for (let i = 0; i < events.length; i++) {
        if (events[i].name === eventName) {
            return events[i];
        }
    }
    return null;
}

function viewRegistration(id) {
    const registrations = getRegistrations();
    let registration = null;

    for (let i = 0; i < registrations.length; i++) {
        if (registrations[i].id === id) {
            registration = registrations[i];
            break;
        }
    }

    if (!registration) {
        return;
    }

    const eventInfo = findEventByName(registration.selectedEvent);
    const detailsBox = document.getElementById("registrationDetails");

    let eventSection = `<p><strong>Selected Event:</strong> ${registration.selectedEvent}</p>`;
    if (eventInfo) {
        eventSection = `
            <h3>Registered Event Details</h3>
            <p><strong>Event Name:</strong> ${eventInfo.name}</p>
            <p><strong>Category:</strong> ${eventInfo.category}</p>
            <p><strong>Date:</strong> ${eventInfo.date}</p>
            <p><strong>Venue:</strong> ${eventInfo.venue}</p>
            <p><strong>Fee:</strong> ${formatFee(eventInfo.fee)}</p>
            <p><strong>Description:</strong> ${eventInfo.description}</p>
        `;
    }

    detailsBox.innerHTML = `
        <h2>Registration Summary</h2>
        <p><strong>Registration ID:</strong> ${registration.id}</p>
        <p><strong>Status:</strong> ${registration.status}</p>
        <p><strong>Registration Date:</strong> ${registration.date}</p>
        <p><strong>Participant Name:</strong> ${registration.name}</p>
        <p><strong>Email:</strong> ${registration.email}</p>
        <p><strong>Mobile:</strong> ${registration.mobile}</p>
        <p><strong>Gender:</strong> ${registration.gender}</p>
        <p><strong>Department:</strong> ${registration.department}</p>
        <p><strong>Year of Study:</strong> ${registration.year}</p>
        <p><strong>Interests:</strong> ${Array.isArray(registration.interests) ? registration.interests.join(", ") : "None"}</p>
        <p><strong>Comments:</strong> ${registration.comments ? registration.comments : "None"}</p>
        <hr>
        ${eventSection}
    `;

    document.getElementById("registrationDialog").showModal();
}

function closeRegistrationDetails() {
    document.getElementById("registrationDialog").close();
}

function cancelRegistration(id) {
    const confirmCancel = confirm("Are you sure you want to cancel this registration?");

    if (!confirmCancel) {
        return;
    }

    let registrations = getRegistrations();

    for (let i = 0; i < registrations.length; i++) {
        if (registrations[i].id === id) {
            registrations[i].status = "Cancelled";
            break;
        }
    }

    localStorage.setItem("registrations", JSON.stringify(registrations));
    displayRegistrations();
    updateDashboard();
}

function updateDashboard() {
    const registrations = getRegistrations();
    let technicalCount = 0;
    let culturalCount = 0;
    let cancelledCount = 0;

    for (let i = 0; i < events.length; i++) {
        if (events[i].category === "Technical Workshop" || events[i].category === "Coding Competition") {
            technicalCount++;
        } else if (events[i].category === "Cultural Event") {
            culturalCount++;
        }
    }

    for (let i = 0; i < registrations.length; i++) {
        if (registrations[i].status === "Cancelled") {
            cancelledCount++;
        }
    }

    document.getElementById("totalEvents").textContent = events.length;
    document.getElementById("totalRegistrations").textContent = registrations.length;
    document.getElementById("technicalEvents").textContent = technicalCount;
    document.getElementById("culturalEvents").textContent = culturalCount;
    document.getElementById("cancelledRegistrations").textContent = cancelledCount;

    const cards = document.getElementsByClassName("dashboard-card");
    for (let i = 0; i < cards.length; i++) {
        cards[i].style.borderTop = "4px solid #2563eb";
    }
}

displayRegistrations();
updateDashboard();
