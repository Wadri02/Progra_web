const contenedor = document.getElementById('contenedor-personajes');
const inputBusqueda = document.getElementById('input-busqueda');
const btnBuscar = document.getElementById('btn-buscar');

async function obtenerPersonajes(nombre = '') {
    try {
        const urlAPI = `https://rickandmortyapi.com/api/character/?name=${nombre}`;
        const respuesta = await fetch(urlAPI);
        
        contenedor.innerHTML = '';

        if (respuesta.ok) {
            const datos = await respuesta.json();
            dibujarCartas(datos.results);
        } else {
            contenedor.innerHTML = '<p class="mensaje-error">No se encontraron personajes. 🛸</p>';
        }
    } catch (error) {
        console.error('Error al obtener los datos:', error);
    }
}

function dibujarCartas(personajes) {
    personajes.forEach(personaje => {
        const carta = document.createElement('div');
        carta.classList.add('carta');

        carta.innerHTML = `
            <img src="${personaje.image}" alt="${personaje.name}">
            <div class="info-carta">
                <h3>${personaje.name}</h3>
                <p><strong>Estado:</strong> ${personaje.status}</p>
                <p><strong>Especie:</strong> ${personaje.species}</p>
            </div>
        `;

        // Al hacer clic, enviamos al usuario a detalle.html con el ID en la URL
        carta.addEventListener('click', () => {
            window.location.href = `detalle.html?id=${personaje.id}`;
        });

        contenedor.appendChild(carta);
    });
}

// Eventos de Búsqueda
btnBuscar.addEventListener('click', () => {
    obtenerPersonajes(inputBusqueda.value.trim());
});

inputBusqueda.addEventListener('keypress', (evento) => {
    if (evento.key === 'Enter') {
        obtenerPersonajes(inputBusqueda.value.trim());
    }
});

// Iniciar cargando todos los personajes
obtenerPersonajes();