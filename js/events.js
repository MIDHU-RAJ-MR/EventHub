var currencySymbol = "₹";

const events = [
    {
        id: 1,
        name: "Web Development Workshop",
        category: "Technical Workshop",
        date: "2026-12-10",
        venue: "Computer Lab",
        description: "A workshop covering HTML, CSS and JavaScript.",
        fee: 100,
        image: "images/workshop.jpg"
    },
    {
        id: 2,
        name: "Artificial Intelligence Seminar",
        category: "Seminar",
        date: "2026-12-15",
        venue: "Main Auditorium",
        description: "Learn about artificial intelligence and its applications.",
        fee: 150,
        image: "images/seminar.jpg"
    },
    {
        id: 3,
        name: "Coding Challenge",
        category: "Coding Competition",
        date: "2026-12-20",
        venue: "Programming Lab",
        description: "Test your programming and problem-solving skills.",
        fee: 50,
        image: "images/competition.jpg"
    },
    {
        id: 4,
        name: "Cultural Fest",
        category: "Cultural Event",
        date: "2026-12-25",
        venue: "College Ground",
        description: "Enjoy music, dance and other cultural activities.",
        fee: 200,
        image: "images/banner.jpg"
    },
    {
        id: 5,
        name: "Career Guidance Session",
        category: "Career Development",
        date: "2026-12-28",
        venue: "Seminar Hall",
        description: "Get guidance about career opportunities and interviews.",
        fee: 0,
        image: "images/seminar.jpg"
    }
];

function formatFee(fee) {
    if (fee === 0) {
        return "Free";
    }
    return currencySymbol + fee;
}

function displayEvents(eventArray) {
    const eventList = document.getElementById("eventList");

    if (!eventList) {
        return;
    }

    eventList.innerHTML = "";

    for (let i = 0; i < eventArray.length; i++) {
        const item = eventArray[i];

        eventList.innerHTML += `
            <div class="event-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="event-card-body">
                    <span class="category-tag">${item.category}</span>
                    <h3>${item.name}</h3>
                    <p><strong>Date:</strong> ${item.date}</p>
                    <p><strong>Venue:</strong> ${item.venue}</p>
                    <p class="event-desc">${item.description}</p>
                    <p><strong>Fee:</strong> ${formatFee(item.fee)}</p>

                    <div class="card-actions">
                        <button type="button" class="btn btn-secondary" onclick="showEventDetails(${item.id})">
                            View Details
                        </button>
                        <button type="button" class="btn" onclick="selectEvent(${item.id})">
                            Register Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
}

function filterEvents() {
    const searchInput = document.getElementById("eventSearch");
    const categoryInput = document.getElementById("categoryFilter");
    const noEvents = document.getElementById("noEvents");

    if (!searchInput || !categoryInput) {
        return;
    }

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedCategory = categoryInput.value;
    let filteredEvents = [];

    for (let i = 0; i < events.length; i++) {
        const current = events[i];
        const matchesName = current.name.toLowerCase().indexOf(searchText) !== -1;
        const matchesCategory = selectedCategory === "" || current.category === selectedCategory;

        if (matchesName && matchesCategory) {
            filteredEvents.push(current);
        }
    }

    displayEvents(filteredEvents);

    if (noEvents) {
        if (filteredEvents.length === 0) {
            noEvents.innerText = "No matching events available.";
            noEvents.style.display = "block";
        } else {
            noEvents.innerText = "";
            noEvents.style.display = "none";
        }
    }
}

function findEventById(id) {
    for (let i = 0; i < events.length; i++) {
        if (events[i].id === id) {
            return events[i];
        }
    }
    return null;
}

function showEventDetails(id) {
    const selectedEvent = findEventById(id);

    if (selectedEvent) {
        const details = document.getElementById("eventDetails");
        details.innerHTML = `
            <h2>${selectedEvent.name}</h2>
            <p><strong>Category:</strong> ${selectedEvent.category}</p>
            <p><strong>Date:</strong> ${selectedEvent.date}</p>
            <p><strong>Venue:</strong> ${selectedEvent.venue}</p>
            <p><strong>Registration Fee:</strong> ${formatFee(selectedEvent.fee)}</p>
            <p><strong>Description:</strong> ${selectedEvent.description}</p>
        `;

        document.getElementById("eventDialog").showModal();
    }
}

function closeEventDetails() {
    document.getElementById("eventDialog").close();
}

function selectEvent(id) {
    window.location.href = "registrations.html?event=" + id;
}

displayEvents(events);
