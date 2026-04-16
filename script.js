let gameMode = false;
let targetBuilding = null;
let guessMarker = null;
let targetMarker = null;

const map = L.map('map', {
  crs: L.CRS.Simple,
  minZoom: -1
});

const bounds = [[0, 0], [600, 1000]];

// Add campus image
L.imageOverlay('images/Milton_Academy_Map.jpg', bounds).addTo(map);
map.fitBounds(bounds);


const buildings = [
  { name: "Pritzker Science Center", coords: [200, 220] },
  { name: "Warren Hall", coords: [300, 470] },
  { name: "Student Center", coords: [300, 440] },
  { name: "Health Center", coords: [390, 940]},
  { name: "Arts and Media Center", coords: [150, 400]},
  { name: "Wigglesworth Hall", coords: [300, 400]},
  { name: "Ware Hall", coords: [210, 470]},
  { name: "", coords: []},
  { name: "", coords: []},
  { name: "", coords: []},
  { name: "", coords: []},
  { name: "", coords: []},
];

buildings.forEach(b => {
  L.marker(b.coords).addTo(map)
    .on("click", () => selectBuilding(b.name));
});



function selectBuilding(name) {
  const data = schoolData[name];

  document.getElementById("buildingName").innerText = name;

  // Show building description
  document.getElementById("buildingInfo").innerHTML =
    `<p>${data.description}</p>`;

  // Reset lower panels
  document.getElementById("floors").innerHTML = "";
  document.getElementById("departments").innerHTML = "";
  document.getElementById("details").innerHTML = "";

  // Create floor buttons
  for (let floor in data.floors) {
    const btn = document.createElement("button");
    btn.innerText = "Floor " + floor;

    btn.onclick = () => showDepartments(name, floor);

    document.getElementById("floors").appendChild(btn);
  }
}

// =====================
// SHOW DEPARTMENTS
// =====================

function showDepartments(building, floor) {
  const container = document.getElementById("departments");
  container.innerHTML = "";

  const departments = schoolData[building].floors[floor];

  departments.forEach(dep => {
    const btn = document.createElement("button");
    btn.innerText = dep.department;

    btn.onclick = () => showDetails(dep);

    container.appendChild(btn);
  });
}

// =====================
// SHOW DETAILS
// =====================

function showDetails(dep) {
  document.getElementById("details").innerHTML = `
    <h4>${dep.department}</h4>
    <p>${dep.description}</p>
    <p><strong>Teachers:</strong> ${dep.teachers.join(", ")}</p>
  `;
}

function startGame() {
  gameMode = true;

  // pick random building
  const randomIndex = Math.floor(Math.random() * buildings.length);
  targetBuilding = buildings[randomIndex];

  alert("Game started! Click where you think: " + targetBuilding.name);

  // listen for guesses
  map.on("click", handleGuess);
}

function handleGuess(e) {
  if (!gameMode) return;

  const guess = e.latlng;

  // remove old guess marker
  if (guessMarker) map.removeLayer(guessMarker);

  guessMarker = L.marker(guess).addTo(map);

  // target marker
  if (targetMarker) map.removeLayer(targetMarker);

  targetMarker = L.marker(targetBuilding.coords).addTo(map);

  // simple distance check (pixel distance)
  const dx = guess.lat - targetBuilding.coords[0];
  const dy = guess.lng - targetBuilding.coords[1];
  const distance = Math.sqrt(dx * dx + dy * dy);

  let result =
    distance < 50 ? "🔥 Very Close!" :
    distance < 120 ? "👍 Not bad" :
    "❌ Far away";

  alert(result + "\nCorrect answer: " + targetBuilding.name);

  gameMode = false;
}

function endGame() {
  gameMode = false;

  if (guessMarker) map.removeLayer(guessMarker);
  if (targetMarker) map.removeLayer(targetMarker);

  map.off("click", handleGuess);

  alert("Game ended");
}