
// ==========================================
// SMART CITY 360 - MAIN JAVASCRIPT
// ==========================================

const STORAGE_KEY = "smartCity360Data";

const locations = {
    "Shivajinagar": [18.5308, 73.8475],
    "Deccan": [18.5164, 73.8415],
    "Kothrud": [18.5074, 73.8077],
    "Aundh": [18.5590, 73.8077],
    "Swargate": [18.5018, 73.8636],
    "Baner": [18.5590, 73.7868],
    "Hinjewadi": [18.5913, 73.7389],
    "Hadapsar": [18.5089, 73.9259],
    "Kharadi": [18.5515, 73.9348]
};

const initialData = {
    emergencies: [
        {
            id: 1,
            type: "Medical",
            location: "Kharadi",
            severity: 5,
            status: "Pending",
            assignedVehicle: null,
            route: []
        },
        {
            id: 2,
            type: "Fire",
            location: "Baner",
            severity: 5,
            status: "Pending",
            assignedVehicle: null,
            route: []
        },
        {
            id: 3,
            type: "Accident",
            location: "Swargate",
            severity: 4,
            status: "Pending",
            assignedVehicle: null,
            route: []
        }
    ],

    vehicles: [
        { id: 101, type: "Ambulance", location: "Shivajinagar", available: true },
        { id: 102, type: "Ambulance", location: "Hadapsar", available: true },
        { id: 103, type: "Fire Brigade", location: "Kothrud", available: true },
        { id: 104, type: "Fire Brigade", location: "Baner", available: true },
        { id: 105, type: "Police", location: "Swargate", available: true },
        { id: 106, type: "Police", location: "Aundh", available: true }
    ]
};

// ==========================================
// DATA MANAGEMENT
// ==========================================

function getData() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        if (saved) {
            return JSON.parse(saved);
        }
    } catch (error) {
        console.error("Could not read saved data:", error);
    }

    saveData(initialData);
    return structuredClone(initialData);
}

function saveData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetDemoData() {
    saveData(initialData);
    location.reload();
}

// ==========================================
// COMMON HELPERS
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function getSeverityLabel(value) {
    return ({
        5: "Critical",
        4: "High",
        3: "Medium",
        2: "Low",
        1: "Minor"
    })[value] || "Unknown";
}

function getStatusHTML(status) {
    return `<span class="status status-${status.toLowerCase()}">
        ${escapeHTML(status)}
    </span>`;
}

function getVehicleIcon(type) {
    return ({
        "Ambulance": "🚑",
        "Fire Brigade": "🚒",
        "Police": "🚓"
    })[type] || "🚘";
}

function updateDate() {
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString(
            "en-IN",
            { day: "numeric", month: "short", year: "numeric" }
        );
    }
}

// ==========================================
// DASHBOARD
// ==========================================

function renderDashboard() {
    const data = getData();

    const active = data.emergencies.filter(
        e => e.status === "Pending" || e.status === "Dispatched"
    ).length;

    const completed = data.emergencies.filter(
        e => e.status === "Completed"
    ).length;

    const available = data.vehicles.filter(
        v => v.available
    ).length;

    document.getElementById("totalEmergencies").textContent =
        data.emergencies.length;

    document.getElementById("activeEmergencies").textContent =
        active;

    document.getElementById("availableVehicles").textContent =
        available;

    document.getElementById("completedEmergencies").textContent =
        completed;

    const table = document.getElementById("recentEmergencyTable");

    table.innerHTML = [...data.emergencies]
        .sort((a, b) => b.id - a.id)
        .slice(0, 5)
        .map(e => `
            <tr>
                <td>#E${String(e.id).padStart(3, "0")}</td>
                <td>${escapeHTML(e.type)}</td>
                <td>${escapeHTML(e.location)}</td>
                <td>
                    <span class="severity severity-${e.severity}">
                        ${getSeverityLabel(e.severity)}
                    </span>
                </td>
                <td>${getStatusHTML(e.status)}</td>
            </tr>
        `).join("");

    const types = ["Medical", "Fire", "Accident", "Crime"];

    document.getElementById("emergencyDistribution").innerHTML =
        types.map(type => {
            const count = data.emergencies.filter(
                e => e.type === type
            ).length;

            return `
                <div class="distribution-item">
                    <span>${type}</span>
                    <strong>${count}</strong>
                    <span>Registered incidents</span>
                </div>
            `;
        }).join("");

    updateDate();
}

// ==========================================
// EMERGENCY REGISTRATION
// ==========================================

function registerEmergency(event) {
    event.preventDefault();

    const type = document.getElementById("emergencyType").value;
    const location = document.getElementById("emergencyLocation").value;
    const severity = Number(document.getElementById("severity").value);

    const message = document.getElementById("formMessage");

    if (!type || !location || severity < 1 || severity > 5) {
        message.textContent = "Please complete all emergency details.";
        message.className = "form-message error";
        return;
    }

    const data = getData();

    const newId = Math.max(
        0,
        ...data.emergencies.map(e => e.id)
    ) + 1;

    const emergency = {
        id: newId,
        type,
        location,
        severity,
        status: "Pending",
        assignedVehicle: null,
        route: []
    };

    data.emergencies.push(emergency);
    saveData(data);

    message.textContent =
        `Emergency E${String(newId).padStart(3, "0")} registered successfully!`;

    message.className = "form-message success";

    document.getElementById("emergencyForm").reset();

    renderEmergencyTable();
}

// ==========================================
// SIMULATED SHORTEST PATH
// Used only until the C++ API is connected.
// ==========================================

const roads = [
    ["Shivajinagar", "Deccan", 3],
    ["Shivajinagar", "Kothrud", 7],
    ["Shivajinagar", "Aundh", 6],
    ["Deccan", "Kothrud", 4],
    ["Deccan", "Swargate", 5],
    ["Kothrud", "Baner", 8],
    ["Aundh", "Baner", 3],
    ["Baner", "Hinjewadi", 6],
    ["Swargate", "Hadapsar", 7],
    ["Hadapsar", "Kharadi", 5],
    ["Baner", "Kharadi", 12],
    ["Deccan", "Hadapsar", 11]
];

function findDemoRoute(source, destination) {
    const graph = {};

    Object.keys(locations).forEach(name => graph[name] = []);

    roads.forEach(([a, b, distance]) => {
        graph[a].push([b, distance]);
        graph[b].push([a, distance]);
    });

    const distances = {};
    const previous = {};
    const visited = new Set();

    Object.keys(graph).forEach(name => {
        distances[name] = Infinity;
    });

    distances[source] = 0;

    while (visited.size < Object.keys(graph).length) {
        let current = null;

        Object.keys(distances).forEach(name => {
            if (!visited.has(name) &&
                (current === null ||
                 distances[name] < distances[current])) {
                current = name;
            }
        });

        if (current === null || distances[current] === Infinity) break;
        if (current === destination) break;

        visited.add(current);

        graph[current].forEach(([next, weight]) => {
            const alternative = distances[current] + weight;

            if (alternative < distances[next]) {
                distances[next] = alternative;
                previous[next] = current;
            }
        });
    }

    if (distances[destination] === Infinity) {
        return { distance: -1, path: [] };
    }

    const path = [];
    let current = destination;

    while (current !== source) {
        path.unshift(current);
        current = previous[current];

        if (!current) return { distance: -1, path: [] };
    }

    path.unshift(source);

    return {
        distance: distances[destination],
        path
    };
}

// ==========================================
// VEHICLE ALLOCATION
// ==========================================

function dispatchEmergency(id) {
    const data = getData();

    const emergency = data.emergencies.find(
        e => e.id === Number(id)
    );

    if (!emergency || emergency.status !== "Pending") {
        alert("This emergency cannot be dispatched.");
        return;
    }

    const requiredType = emergency.type === "Fire"
        ? "Fire Brigade"
        : ["Medical", "Accident"].includes(emergency.type)
            ? "Ambulance"
            : "Police";

    let bestVehicle = null;
    let bestRoute = null;

    data.vehicles.forEach(vehicle => {
        if (!vehicle.available || vehicle.type !== requiredType) {
            return;
        }

        const route = findDemoRoute(
            vehicle.location,
            emergency.location
        );

        if (route.distance < 0) return;

        if (!bestRoute || route.distance < bestRoute.distance) {
            bestVehicle = vehicle;
            bestRoute = route;
        }
    });

    if (!bestVehicle) {
        alert("No suitable available vehicle found.");
        return;
    }

    bestVehicle.available = false;

    emergency.assignedVehicle = bestVehicle.id;
    emergency.status = "Dispatched";
    emergency.route = bestRoute.path;

    saveData(data);

    alert(
        `Vehicle ${bestVehicle.id} dispatched!\n` +
        `Route: ${bestRoute.path.join(" → ")}\n` +
        `Distance: ${bestRoute.distance} km`
    );

    renderEmergencyTable();
    renderDashboard();
    renderVehicles();
    renderMap();
}

// ==========================================
// COMPLETE EMERGENCY
// ==========================================

function completeEmergency(id) {
    const data = getData();

    const emergency = data.emergencies.find(
        e => e.id === Number(id)
    );

    if (!emergency || emergency.status !== "Dispatched") {
        return;
    }

    const vehicle = data.vehicles.find(
        v => v.id === emergency.assignedVehicle
    );

    if (vehicle) {
        vehicle.available = true;
        vehicle.location = emergency.location;
    }

    emergency.status = "Completed";

    saveData(data);

    renderEmergencyTable();
    renderDashboard();
    renderVehicles();
    renderMap();
}

// ==========================================
// EMERGENCY TABLE
// ==========================================

function renderEmergencyTable() {
    const table = document.getElementById("emergencyTable");

    if (!table) return;

    const data = getData();

    const filter = document.getElementById("emergencyFilter")?.value || "All";

    const filtered = [...data.emergencies]
        .filter(e => filter === "All" || e.status === filter)
        .sort((a, b) => b.severity - a.severity || a.id - b.id);

    if (!filtered.length) {
        table.innerHTML = `
            <tr><td colspan="6">No emergencies found.</td></tr>
        `;
        return;
    }

    table.innerHTML = filtered.map(e => `
        <tr>
            <td>#E${String(e.id).padStart(3, "0")}</td>
            <td>${escapeHTML(e.type)}</td>
            <td>${escapeHTML(e.location)}</td>
            <td>
                <span class="severity severity-${e.severity}">
                    ${getSeverityLabel(e.severity)}
                </span>
            </td>
            <td>${getStatusHTML(e.status)}</td>
            <td>
                ${e.status === "Pending"
                    ? `<button class="action-btn"
                        onclick="dispatchEmergency(${e.id})">
                        Dispatch
                       </button>`
                    : e.status === "Dispatched"
                    ? `<button class="action-btn"
                        onclick="completeEmergency(${e.id})">
                        Complete
                       </button>`
                    : `<span class="green-text">Resolved ✓</span>`
                }
            </td>
        </tr>
    `).join("");
}

// ==========================================
// VEHICLE MANAGEMENT
// ==========================================

function renderVehicles() {
    const data = getData();

    const available = data.vehicles.filter(v => v.available).length;

    const total = document.getElementById("totalVehicles");
    const free = document.getElementById("freeVehicles");
    const busy = document.getElementById("busyVehicles");

    if (total) total.textContent = data.vehicles.length;
    if (free) free.textContent = available;
    if (busy) busy.textContent = data.vehicles.length - available;

    const grid = document.getElementById("vehicleGrid");

    if (!grid) return;

    const filter = document.getElementById("vehicleFilter")?.value || "All";

    const vehicles = data.vehicles.filter(
        v => filter === "All" || v.type === filter
    );

    grid.innerHTML = vehicles.map(v => `
        <div class="vehicle-card">
            <div class="vehicle-card-top">
                <span class="vehicle-emoji">${getVehicleIcon(v.type)}</span>
                ${getStatusHTML(v.available ? "Available" : "Dispatched")}
            </div>

            <h3>${escapeHTML(v.type)} #${v.id}</h3>
            <p>📍 Location: ${escapeHTML(v.location)}</p>
            <p>Vehicle ID: ${v.id}</p>
        </div>
    `).join("");
}

// ==========================================
// LEAFLET CITY MAP
// ==========================================

let cityMapInstance = null;

function renderMap() {
    const mapElement = document.getElementById("cityMap");

    if (!mapElement || typeof L === "undefined") return;

    const data = getData();

    if (cityMapInstance) {
        cityMapInstance.remove();
        cityMapInstance = null;
    }

    cityMapInstance = L.map("cityMap").setView(
        [18.5300, 73.8500], 11
    );

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution: "&copy; OpenStreetMap contributors"
        }
    ).addTo(cityMapInstance);

    Object.entries(locations).forEach(([name, coords]) => {
        L.circleMarker(coords, {
            radius: 7,
            color: "#3985ff",
            fillColor: "#3985ff",
            fillOpacity: 1
        })
        .addTo(cityMapInstance)
        .bindPopup(`<b>${escapeHTML(name)}</b><br>Simulated city location`);
    });

    data.vehicles.forEach(vehicle => {
        const coords = locations[vehicle.location];

        if (!coords) return;

        L.marker(coords)
            .addTo(cityMapInstance)
            .bindPopup(
                `${getVehicleIcon(vehicle.type)} ${escapeHTML(vehicle.type)} #${vehicle.id}<br>` +
                `Status: ${vehicle.available ? "Available" : "Dispatched"}`
            );
    });

    data.emergencies
        .filter(e => e.status !== "Completed")
        .forEach(emergency => {
            const coords = locations[emergency.location];

            if (!coords) return;

            L.circleMarker(coords, {
                radius: 11,
                color: "#ff5364",
                fillColor: "#ff5364",
                fillOpacity: 0.7
            })
            .addTo(cityMapInstance)
            .bindPopup(
                `🚨 ${escapeHTML(emergency.type)}<br>` +
                `${escapeHTML(emergency.location)}<br>` +
                `Severity: ${getSeverityLabel(emergency.severity)}`
            );
        });

    // Show the assigned simulated route
    data.emergencies
        .filter(e => e.status === "Dispatched" && e.route?.length > 1)
        .forEach(e => {
            const coordinates = e.route
                .map(name => locations[name])
                .filter(Boolean);

            if (coordinates.length > 1) {
                L.polyline(coordinates, {
                    color: "#36a4ff",
                    weight: 4,
                    dashArray: "8 8"
                }).addTo(cityMapInstance);
            }
        });

    const locationList = document.getElementById("locationList");

    if (locationList) {
        locationList.innerHTML = Object.keys(locations).map(name => `
            <div class="location-item">
                <span>📍 ${escapeHTML(name)}</span>
                <span>Connected</span>
            </div>
        `).join("");
    }

    const emergencyList = document.getElementById("mapEmergencyList");

    if (emergencyList) {
        const active = data.emergencies.filter(
            e => e.status !== "Completed"
        );

        emergencyList.innerHTML = active.length
            ? active.map(e => `
                <div class="location-item">
                    <span>${escapeHTML(e.type)} - ${escapeHTML(e.location)}</span>
                    ${getStatusHTML(e.status)}
                </div>
            `).join("")
            : "<p class='muted'>No active incidents.</p>";
    }
}

// ==========================================
// PAGE INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const page = document.body.dataset.page;

    if (page === "dashboard") {
        renderDashboard();
    }

    if (page === "emergency") {
        renderEmergencyTable();

        document.getElementById("emergencyForm")
            ?.addEventListener("submit", registerEmergency);

        document.getElementById("emergencyFilter")
            ?.addEventListener("change", renderEmergencyTable);
    }

    if (page === "vehicles") {
        renderVehicles();

        document.getElementById("vehicleFilter")
            ?.addEventListener("change", renderVehicles);
    }

    if (page === "map") {
        renderMap();
    }

});
