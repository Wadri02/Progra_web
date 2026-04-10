const contenedorDetalle = document.getElementById('contenedor-detalle');
const btnVolver = document.getElementById('btn-volver');

// Leemos el ID de la URL
const parametrosURL = new URLSearchParams(window.location.search);
const personajeId = parametrosURL.get('id');

async function obtenerDetalle() {
    if (!personajeId) {
        contenedorDetalle.innerHTML = '<p class="mensaje-error">Error: No se seleccionó ningún personaje.</p>';
        return;
    }

    try {
        const respuesta = await fetch(`https://rickandmortyapi.com/api/character/${personajeId}`);
        const personaje = await respuesta.json();
        
        dibujarDetalle(personaje);
    } catch (error) {
        console.error('Error:', error);
    }
}

function dibujarDetalle(personaje) {
    contenedorDetalle.innerHTML = `
        <div class="tarjeta-gigante">
            <img src="${personaje.image}" alt="${personaje.name}">
            <div class="info-gigante">
                <h2>${personaje.name}</h2>
                <p><strong>Estado:</strong> ${personaje.status}</p>
                <p><strong>Especie:</strong> ${personaje.species}</p>
                <p><strong>Género:</strong> ${personaje.gender}</p>
                <p><strong>Origen:</strong> ${personaje.origin.name}</p>
                <p><strong>Ubicación actual:</strong> ${personaje.location.name}</p>
                <p><strong>Aparece en:</strong> ${personaje.episode.length} episodio(s)</p>
            </div>
        </div>
    `;
}

// Evento para el botón de volver
btnVolver.addEventListener('click', () => {
    window.history.back(); 
});

// Ejecutar al iniciar
obtenerDetalle();