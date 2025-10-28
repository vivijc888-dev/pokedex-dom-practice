// Paso 1: Selección básica de elementos del DOM
console.log("¡La aplicación está funcionando! 🚀");

// Seleccionamos los elementos del DOM
const input = document.querySelector<HTMLInputElement>("#pokemonName");
const searchBtn = document.querySelector<HTMLButtonElement>("#searchBtn");
const result = document.querySelector<HTMLDivElement>("#result");

// Interfaz simple para el Pokémon
interface Pokemon {
    id: number;
    name: string;
    height: number;
    weight: number;
    sprites: {
        front_default: string;
    };
    types: {
        type: {
            name: string;
        };
    }[];
}

// Verificamos que los elementos existan
if (!input || !searchBtn || !result) {
    console.error("❌ No se encontraron algunos elementos del DOM");
} else {
    console.log("✅ Todos los elementos del DOM encontrados correctamente");
    
    // Paso 2: Creación dinámica de elementos
    const message = document.createElement("p");
    message.textContent = "Welcome to the Pokédex DOM";
    message.style.color = "#00f3ff";
    message.style.fontWeight = "bold";
    message.style.textAlign = "center";
    message.style.marginBottom = "20px";
    
    // Insertar el mensaje antes del search-box
    const searchBox = document.querySelector(".search-box");
    if (searchBox) {
        searchBox.parentNode?.insertBefore(message, searchBox);
    }
    
    // Paso 3: Manejo de eventos básicos
    input.addEventListener("focus", () => {
        input.style.border = "2px solid #00f3ff";
        message.textContent = "Start searching for your Pokémon!";
    });

    input.addEventListener("blur", () => {
        input.style.border = "";
        message.textContent = "Welcome to the Pokédex DOM";
    });

    // Permitir búsqueda con Enter
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            searchBtn.click();
        }
    });

    // Paso 4: Función para buscar Pokémon con PokeAPI
    async function searchPokemon(name: string): Promise<void> {
        // Mostrar loading
        result.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <div style="width: 50px; height: 50px; border: 3px solid #00f3ff; border-top: 3px solid transparent; border-radius: 50%; margin: 0 auto; animation: spin 1s linear infinite;"></div>
                <p style="color: #00f3ff; margin-top: 20px;">Searching for ${name}...</p>
            </div>
        `;

        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);
            
            if (!response.ok) {
                throw new Error("Pokémon not found");
            }
            
            const data: Pokemon = await response.json();
            displayPokemon(data);
            
        } catch (error) {
            result.innerHTML = `
                <div style="text-align: center; padding: 30px; color: #ff4444;">
                    <h3>❌ Pokémon Not Found</h3>
                    <p>Please check the name and try again.</p>
                    <p style="color: #00f3ff; font-size: 0.9rem;">Tip: Try "pikachu", "charizard", "eevee"</p>
                </div>
            `;
        }
    }

    // Función SIMPLIFICADA para mostrar el Pokémon
    function displayPokemon(pokemon: Pokemon): void {
        // Crear los tipos como string
        let typesHTML = '';
        pokemon.types.forEach(type => {
            typesHTML += `<span style="display: inline-block; padding: 5px 15px; margin: 2px; border-radius: 20px; background: #00f3ff; color: black; font-weight: bold;">${type.type.name}</span>`;
        });

        result.innerHTML = `
            <div class="pokemon-card">
                <div class="pokemon-header">
                    <h2 class="pokemon-name">${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>
                    <span class="pokemon-id">#${pokemon.id.toString().padStart(3, '0')}</span>
                </div>
                
                <div class="sprites-container">
                    <div class="sprite-box">
                        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" />
                        <p>Front View</p>
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin: 20px 0;">
                    <div style="text-align: center;">
                        <h4 class="pokemon-details-key">Height</h4>
                        <p class="pokemon-details-value">${pokemon.height / 10} m</p>
                    </div>
                    <div style="text-align: center;">
                        <h4 class="pokemon-details-key">Weight</h4>
                        <p class="pokemon-details-value">${pokemon.weight / 10} kg</p>
                    </div>
                </div>
                
                <div style="text-align: center; margin: 20px 0;">
                    <h4 class="pokemon-details-key">Type</h4>
                    <div style="margin-top: 10px;">
                        ${typesHTML}
                    </div>
                </div>
            </div>
        `;
    }

    // Event listener para el botón de búsqueda
    searchBtn.addEventListener("click", () => {
        const pokemonName = input.value.trim();
        if (pokemonName !== "") {
            searchPokemon(pokemonName);
        } else {
            result.innerHTML = `<p style="color: red; text-align: center;">⚠️ Please enter a Pokémon name</p>`;
        }
    });
}

// Agregar estilos para la animación de loading
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);