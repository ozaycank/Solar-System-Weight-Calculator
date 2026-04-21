// DOM Elements
const massInput = document.getElementById("mass");
const planetSelect = document.getElementById("planet-select");
const calculateButton = document.getElementById("calculate-btn");
const planetImage = document.getElementById("planet-image");
const descriptionDiv = document.getElementById("description");

// Data - Gezegen verilerimiz
const planetList = [
  { name: "Mercury", gravity: 3.7 },
  { name: "Venus", gravity: 8.87 },
  { name: "Earth", gravity: 9.81 },
  { name: "Mars", gravity: 3.71 },
  { name: "Jupiter", gravity: 24.79 },
  { name: "Saturn", gravity: 10.44 },
  { name: "Uranus", gravity: 8.69 },
  { name: "Neptune", gravity: 11.15 },
  { name: "Pluto", gravity: 0.62 },
  { name: "Moon", gravity: 1.62 },
];

// Sayfa yüklendiğinde Select (Dropdown) içini gezegenlerle doldurur.

const initDropdown = () => {
  planetList.forEach((planet) => {
    const option = document.createElement("option");
    option.value = planet.name.toLowerCase();
    option.textContent = planet.name;
    planetSelect.appendChild(option);
  });
};

planetSelect.addEventListener("change", (e) => {
  const selectedPlanet = e.target.value;

  if (selectedPlanet === "none") {
    // Seçim yapılmadıysa varsayılan resim (karadelik) görünsün
    planetImage.src = `./images/blackhole.png`;
  } else {
    // Geçerli bir gezegen seçildiyse onun resmini yükle
    planetImage.src = `./images/${selectedPlanet}.png`;
  }
});

// Hesaplama Butonuna tıklandığında çalışacak fonksiyon

calculateButton.addEventListener("click", () => {
  const mass = parseFloat(massInput.value);
  const selectedPlanetValue = planetSelect.value;

  // 1. Validasyon: Sayı girilmediyse
  if (isNaN(mass) || mass <= 0) {
    descriptionDiv.innerHTML = `<p class="error">Please enter a valid mass.</p>`;
    return;
  }

  // 2. Validasyon: Gezegen seçilmediyse
  if (selectedPlanetValue === "none") {
    descriptionDiv.innerHTML = `<p class="error">Please select a planet.</p>`;
    return;
  }

  // 3. Hesaplama: Seçilen gezegenin objesini diziden bul
  const planetObj = planetList.find(
    (p) => p.name.toLowerCase() === selectedPlanetValue,
  );

  // Ağırlık hesabı: Kütle * Yerçekimi
  const weight = (mass * planetObj.gravity).toFixed(2);

  // 4. Ekrana Yazdırma: Sonucu div içine basıyoruz
  descriptionDiv.innerHTML = `
    <div class="result-box">
      <p>The weight of the object on <strong>${planetObj.name}</strong></p>
      <div class="weight-circle">${weight} N</div>
    </div>
  `;
});

// Fonksiyonları başlat
initDropdown();
