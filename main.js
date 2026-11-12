// ===== 1. CONFIGURACIÓN =====
const API = 'https://akabab.github.io/superhero-api/api/all.json';

const contenedor = document.getElementById('main');
const buscador = document.getElementById('buscador');

// Acá guardamos todos los personajes (como "comidas" en el TP anterior)
let personajes = [];

// Los poderes vienen en inglés, los traducimos para mostrarlos
const nombresHabilidades = {
  intelligence: 'Inteligencia',
  strength: 'Fuerza',
  speed: 'Velocidad',
  durability: 'Resistencia',
  power: 'Poder',
  combat: 'Combate'
};


// ===== 2. FUNCIONES AUXILIARES =====

// Busca cuál es el poder más alto del personaje
function mejorHabilidad(stats) {
  let mejorNombre = null;
  let mejorValor = 0;

  // for...in recorre cada clave del objeto: intelligence, strength, etc.
  for (const clave in stats) {
    if (stats[clave] > mejorValor) {
      mejorValor = stats[clave];
      mejorNombre = clave;
    }
  }

  return mejorNombre ? `${nombresHabilidades[mejorNombre]} (${mejorValor})` : 'Sin dato';
}

// La altura viene como un array: ["6'2", "188 cm"]. Nos quedamos con los cm
function obtenerAltura(appearance) {
  const cm = appearance.height[1];
  return (!cm || cm === '0 cm') ? 'Sin dato' : cm;
}


// ===== 3. FETCH A LA API =====
fetch(API)
  .then(respuesta => {
    // Si el servidor contesta con error cortamos acá
    if (!respuesta.ok) {
      throw new Error(`Error con el servidor: ${respuesta.status}`);
    }
    return respuesta.json();
  })
  .then(datos => {
    // datos es un array con personajes de todas las editoriales:
    // filter() deja solamente los de Marvel
    const soloMarvel = datos.filter(h => h.biography.publisher === 'Marvel Comics');

    // map() arma objetos simples con solo lo que vamos a mostrar
    personajes = soloMarvel.map(h => ({
      nombre: h.name,
      imagen: h.images.md,
      habilidad: mejorHabilidad(h.powerstats),
      altura: obtenerAltura(h.appearance)
    }));

    mostrarPersonajes(personajes);
  })
  .catch(error => {
    console.error('Error al traer los personajes:', error);
    contenedor.innerHTML = `<p class="mensaje error">No se pudieron cargar los personajes (${error.message}).</p>`;
  });


// ===== 4. MOSTRAR LAS CARDS =====
function mostrarPersonajes(lista) {
  if (lista.length === 0) {
    contenedor.innerHTML = '<p class="mensaje">No se encontraron personajes con ese nombre.</p>';
    return;
  }

  // map() pasa cada personaje a HTML y join('') los une
  contenedor.innerHTML = lista.map(p => `
    <article class="card">
      <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
      <div class="card-info">
        <h2>${p.nombre}</h2>
        <ul class="datos">
          <li><strong>Habilidad:</strong> ${p.habilidad}</li>
          <li><strong>Altura:</strong> ${p.altura}</li>
        </ul>
      </div>
    </article>
  `).join('');
}


// ===== 5. BUSCADOR POR NOMBRE =====
buscador.addEventListener('input', () => {
  const texto = buscador.value.toLowerCase().trim();

  const filtrados = personajes.filter(p =>
    p.nombre.toLowerCase().includes(texto)
  );

  mostrarPersonajes(filtrados);
});