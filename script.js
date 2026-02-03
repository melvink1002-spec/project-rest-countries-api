let allCountries = [];

async function getCountries() {
    try {
        const response = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3,borders");
        
        if (!response.ok) {
            throw new Error('HTTP error');
        }

        const data = await response.json();
        console.log(data);
        } catch (error) {
            console.log("Error fetching countries:", error.message);
        }
    }

    getCountries();

    // search and filter countries

    const searchInput = document.getElementById("search");

    searchInput.addEventListener("input", (e) => {
        const searchTerm = e.target.value.toLowerCase();

        const filtered = allCountries.filter(country => 
            country.name.common.toLowerCase().includes(searchTerm)
        );

        renderCountries(filtered);
    })