// Simulated apartments and cylinders
let apartments = [
    {name: "A101", cylinders: [
        {name: "Kitchen Cylinder", pressure: 60, gasLevel: 70, temperature: 25, valve: "Open"},
        {name: "Backup Cylinder", pressure: 50, gasLevel: 40, temperature: 24, valve: "Closed"}
    ]},
    {name: "A102", cylinders: [
        {name: "Kitchen Cylinder", pressure: 55, gasLevel: 65, temperature: 26, valve: "Open"},
        {name: "Backup Cylinder", pressure: 48, gasLevel: 50, temperature: 24, valve: "Closed"}
    ]}
];

function renderApartments() {
    let container = document.getElementById("apartments");
    container.innerHTML = "";
    apartments.forEach(ap => {
        container.innerHTML += `<h3>Apartment: ${ap.name}</h3>`;
        ap.cylinders.forEach(c => {
            container.innerHTML += `
            <div class="cylinder-card">
                <h4>${c.name}</h4>
                <p>Pressure: ${c.pressure} PSI</p>
                <p>Gas Level: ${c.gasLevel}%</p>
                <p>Temperature: ${c.temperature} °C</p>
                <p>Valve Status: ${c.valve}</p>
            </div>
            `;
        });
    });
}

// Update simulation every 3 seconds
setInterval(() => {
    apartments.forEach(ap => {
        ap.cylinders.forEach(c => {
            c.pressure += Math.floor(Math.random() * 3 - 1);
            c.gasLevel -= Math.random() * 0.5;
            c.temperature += Math.floor(Math.random() * 2 - 1);
        });
    });
    renderApartments();
}, 3000);

renderApartments();

function showSection(sectionId){
    let sections = document.querySelectorAll(".section");

    sections.forEach(sec => sec.style.display = "none");

    document.getElementById(sectionId).style.display = "block";

    // 👇 Load alerts when clicking Alerts
    if(sectionId === "alerts"){
        checkAlerts();
    }
}

/*function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
    document.getElementById(sectionId).style.display = 'block';
}*/
function checkAlerts(){
    let alerts = [];

    apartments.forEach(a => {
        if(a.temp > 35){
            alerts.push(`🔥 High temperature in ${a.name}`);
        }
        if(a.gas < 20){
            alerts.push(`⚠️ Low gas in ${a.name}`);
        }
    });

    let list = document.getElementById("alertsList");
    list.innerHTML = "";

    if(alerts.length === 0){
        list.innerHTML = "<li>No alerts 🚀</li>";
    } else {
        alerts.forEach(alert => {
            list.innerHTML += `<li>${alert}</li>`;
        });
    }
}
setInterval(() => {
    apartments.forEach(a => {
        a.gas -= Math.random() * 2;
        a.temp += Math.random() * 2 - 1;
    });

    renderCharts();
    checkAlerts(); // 👈 ADD THIS
}, 3000);