// Fake dynamic data generator
const trends = [
    { name: "AI Adoption", value: 87 },
    { name: "Blockchain Activity", value: 64 },
    { name: "Quantum R&D Growth", value: 42 },
    { name: "BioTech Investment", value: 76 },
    { name: "Neural Interfaces", value: 33 },
];

const container = document.getElementById("trend-cards");

function createCard(trend) {
    const div = document.createElement("div");
    div.className = "trend-card";
    div.innerHTML = `
        <div class="trend-title">${trend.name}</div>
        <div class="trend-value">${trend.value}%</div>
    `;
    return div;
}

function render() {
    container.innerHTML = "";
    trends.forEach(t => container.appendChild(createCard(t)));
}

// Randomize every 4 seconds
setInterval(() => {
    trends.forEach(t => t.value = Math.floor(Math.random() * 100));
    render();
}, 4000);

render();