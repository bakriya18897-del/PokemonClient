
// Global Pokemon array
let pokemons = [];

// DOM References
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");
const pokemonList = document.getElementById("pokemonList");
const counter = document.getElementById("counter");
const clearBtn = document.getElementById("clearBtn");
const sortBtn = document.getElementById("sortBtn");

// Register events
searchBtn.addEventListener("click", searchPokemon);
clearBtn.addEventListener("click", clearPokemons);
sortBtn.addEventListener("click", sortPokemons);

// Search using Enter
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchPokemon();
    }
});


// Search Pokemon using REST API
function searchPokemon() {

    if (searchBtn.disabled) {
        return;
    }

    const name = searchInput.value.trim().toLowerCase();

    if (name === "") {
        message.textContent = "Please enter a Pokemon name or ID";
        return;
    }

    message.textContent = "Searching...";
    searchBtn.disabled = true;

    const url = "https://pokeapi.co/api/v2/pokemon/" +
        encodeURIComponent(name);

    fetch(url)

        .then(response => {

            if (!response.ok) {
                throw new Error("Pokemon not found or API error");
            }

            return response.json();
        })

        .then(data => {

            console.log(data);

            const pokemon = {
                id: data.id,
                name: data.name,
                image: data.sprites.front_default,
                height: data.height / 10,
                weight: data.weight / 10,

                type: data.types
                    .map(t => t.type.name)
                    .join(", "),

                experience: data.base_experience,

                ability: data.abilities.length > 0
                    ? data.abilities[0].ability.name
                    : "Unknown",

                abilitiesCount: data.abilities.length
            };

            // Prevent duplicate Pokemon
            const exists = pokemons.some(
                p => p.id === pokemon.id
            );

            if (exists) {
                message.textContent = "Pokemon already exists!";
                return;
            }

            // Add Pokemon to the array
            pokemons.push(pokemon);

            console.table(pokemons);
            data.types.forEach(t => {

    const type = t.type.name;

    if (type === "water") {
        console.log("%c" + type, "color: blue");
    }
    else if (type === "fire") {
        console.log("%c" + type, "color: orange");
    }
    else {
        console.log(type);
    }

});

            // Save and display
            savePokemons();

            displayPokemons();

            message.textContent = "Pokemon added successfully!";

            searchInput.value = "";
        })

        .catch(error => {

            console.log(error);

            message.textContent = error.message;
        })

        .finally(() => {

            searchBtn.disabled = false;
        });
}


// Display all Pokemon
function displayPokemons() {

    pokemonList.innerHTML = "";

    counter.textContent = "Total Pokemon: " + pokemons.length;

    if (pokemons.length === 0) {

        pokemonList.textContent = "Your collection is empty.";

        return;
    }

    pokemons.forEach(pokemon => {

        pokemonList.innerHTML += `

            <div class="card">

                <h2>${pokemon.name}</h2>

                <img src="${pokemon.image}"
                     alt="${pokemon.name}">

                <p>ID: ${pokemon.id}</p>

                <p>Height: ${pokemon.height} m</p>

                <p>Weight: ${pokemon.weight} kg</p>

                <p>Types: ${pokemon.type}</p>

                <p>Experience: ${pokemon.experience}</p>

                <p>Ability: ${pokemon.ability}</p>

                <p>Abilities: ${pokemon.abilitiesCount}</p>

                <button class="remove-btn"
                        onclick="removePokemon(${pokemon.id})">

                    Remove

                </button>

            </div>
        `;
    });
}


// Save Pokemon to LocalStorage
function savePokemons() {

    const json = JSON.stringify(pokemons);

    localStorage.setItem("pokemons", json);
}


// Load Pokemon from LocalStorage
function loadPokemons() {

    const json = localStorage.getItem("pokemons");

    if (json !== null) {

        try {

            const savedPokemons = JSON.parse(json);

            if (Array.isArray(savedPokemons)) {
                pokemons = savedPokemons;
            }

        } catch (error) {

            console.log(error);

            pokemons = [];
        }
    }
}


// Remove a specific Pokemon
function removePokemon(id) {

    const confirmed = confirm(
        "Are you sure you want to remove this Pokemon?"
    );

    if (!confirmed) {
        return;
    }

    pokemons = pokemons.filter(
        pokemon => pokemon.id !== id
    );

    savePokemons();

    displayPokemons();

    message.textContent = "Pokemon removed successfully!";
}


// Clear all Pokemon
function clearPokemons() {

    if (pokemons.length === 0) {
        message.textContent = "Collection is already empty.";
        return;
    }

    const confirmed = confirm(
        "Are you sure you want to clear all Pokemon?"
    );

    if (!confirmed) {
        return;
    }

    pokemons = [];

    localStorage.removeItem("pokemons");

    displayPokemons();

    message.textContent = "All Pokemon removed!";
}


// Sort Pokemon by name
function sortPokemons() {

    pokemons.sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    savePokemons();

    displayPokemons();

    message.textContent = "Pokemon sorted by name.";
}


// Initialize application
loadPokemons();

displayPokemons();
