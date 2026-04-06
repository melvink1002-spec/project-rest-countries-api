const detailsContainer = document.getElementById("details");

// THEME LOAD
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// GET CODE
const params = new URLSearchParams(window.location.search);
const code = params.get("code");

// FETCH COUNTRY
async function getCountry() {
  detailsContainer.innerHTML = "<p>Loading country...</p>";

  try {
    const res = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
    const data = await res.json();
    const country = data[0];

    renderCountry(country);

  } catch {
    detailsContainer.innerHTML = "<p>Failed to load country.</p>";
  }
}

// FETCH BORDER COUNTRY NAMES
async function getBorderNames(codes) {
  if (!codes) return [];

  const res = await fetch(
    `https://restcountries.com/v3.1/alpha?codes=${codes.join(",")}`
  );

  const data = await res.json();
  return data;
}

// RENDER
async function renderCountry(country) {
  const borders = await getBorderNames(country.borders);

  const languages = country.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";

  const currencies = country.currencies
    ? Object.values(country.currencies).map(c => c.name).join(", ")
    : "N/A";

  detailsContainer.innerHTML = `
    <div class="details-container">
      <img src="${country.flags.png}" />

      <div>
        <h2>${country.name.common}</h2>

        <p><strong>Native Name:</strong> ${
          Object.values(country.name.nativeName || {})[0]?.common || "N/A"
        }</p>

        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Sub Region:</strong> ${country.subregion || "N/A"}</p>
        <p><strong>Capital:</strong> ${country.capital?.[0] || "N/A"}</p>

        <p><strong>Top Level Domain:</strong> ${country.tld?.join(", ")}</p>
        <p><strong>Currencies:</strong> ${currencies}</p>
        <p><strong>Languages:</strong> ${languages}</p>

        <div class="borders">
          <strong>Border Countries:</strong>
          ${
            borders.length
              ? borders.map(b =>
                  `<button class="border-btn" data-code="${b.cca3}">
                    ${b.name.common}
                  </button>`
                ).join("")
              : " None"
          }
        </div>
      </div>
    </div>
  `;

  // CLICK BORDERS
  document.querySelectorAll(".border-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      window.location.href = `details.html?code=${btn.dataset.code}`;
    });
  });
}

getCountry();