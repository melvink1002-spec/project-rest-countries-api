let allCountries = [];

const countriesContainer = document.getElementById("countries");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");
const themeToggle = document.getElementById("theme-toggle");

// LOAD THEME FROM STORAGE
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}

// FETCH COUNTRIES
async function getCountries() {
  countriesContainer.innerHTML = "<p>Loading countries...</p>";

  try {
    const res = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3"
    );

    const data = await res.json();

    allCountries = data;
    renderCountries(allCountries);

  } catch (err) {
    countriesContainer.innerHTML = "<p>Failed to load countries.</p>";
  }
}

// RENDER
function renderCountries(countries) {
  countriesContainer.innerHTML = "";

  if (countries.length === 0) {
    countriesContainer.innerHTML = "<p>No countries found.</p>";
    return;
  }

  countries.forEach(country => {
    const card = document.createElement("article");

    card.innerHTML = `
      <img src="${country.flags.png}" alt="${country.name.common}" />
      <div>
        <h2>${country.name.common}</h2>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Capital:</strong> ${country.capital?.[0] || "N/A"}</p>
      </div>
    `;

    card.style.cursor = "pointer";

    card.addEventListener("click", () => {
      window.location.href = `details.html?code=${country.cca3}`;
    });

    countriesContainer.appendChild(card);
  });
}

// FILTER
function filterCountries() {
  const search = searchInput.value.toLowerCase();
  const region = regionSelect.value;

  let filtered = allCountries;

  if (search) {
    filtered = filtered.filter(c =>
      c.name.common.toLowerCase().includes(search)
    );
  }

  if (region) {
    filtered = filtered.filter(c => c.region === region);
  }

  renderCountries(filtered);
}

searchInput.addEventListener("input", filterCountries);
regionSelect.addEventListener("change", filterCountries);

// DARK MODE TOGGLE
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");

  themeToggle.textContent = isDark
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// INIT
getCountries();