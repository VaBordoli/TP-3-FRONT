
const API = 'https://akabab.github.io/superhero-api/api/all.json';

const main = document.getElementById('main');
const buscador = document.getElementById('buscador');

let personajes = [];

const habilidades = {
  intelligence: 'Inteligencia',
  strength: 'Fuerza',
  speed: 'Velocidad',
  durability: 'Resistencia',
  power: 'Poder',
  combat: 'Combate'
};

function buscarHabilidad(stats) {
  let nombre = '';
  let valor = 0;

  for (let habilidad in stats) {
    if (stats[habilidad] > valor) {
      valor = stats[habilidad];
      nombre = habilidad;
    }
  }

  if (nombre === '') {
    return 'Sin dato';
  }

  return habilidades[nombre] + ' (' + valor + ')';
}

function verAltura(appearance) {
  let altura = appearance.height[1];

  if (!altura || altura === '0 cm') {
    return 'Sin dato';
  }

  return altura;
}

fetch(API)
  .then(res => {
    if (!res.ok) {
      throw new Error('No se pudieron cargar los datos');
    }

    return res.json();
  })
  .then(datos => {
    let marvel = datos.filter(personaje => {
      return personaje.biography.publisher === 'Marvel Comics';
    });

    personajes = marvel.map(personaje => {
      return {
        nombre: personaje.name,
        imagen: personaje.images.md,
        habilidad: buscarHabilidad(personaje.powerstats),
        altura: verAltura(personaje.appearance)
      };
    });

    mostrar(personajes);
  })
  .catch(error => {
    console.log(error);

    main.innerHTML = '<p class="mensaje error">Hubo un problema al cargar los personajes. Intentá nuevamente.</p>';
  });


function mostrar(lista) {
  if (lista.length === 0) {
    main.innerHTML = '<p class="mensaje">No se encontraron personajes.</p>';
    return;
  }

  let tarjetas = '';

  lista.forEach(personaje => {
    tarjetas += `
      <article class="card">
        <img src="${personaje.imagen}" alt="${personaje.nombre}" loading="lazy">

        <div class="card-info">
          <h2>${personaje.nombre}</h2>

          <ul class="datos">
            <li><strong>Habilidad:</strong> ${personaje.habilidad}</li>
            <li><strong>Altura:</strong> ${personaje.altura}</li>
          </ul>
        </div>
      </article>
    `;
  });

  main.innerHTML = tarjetas;
}


buscador.addEventListener('input', function() {
  let texto = buscador.value.toLowerCase().trim();

  let resultado = personajes.filter(personaje => {
    return personaje.nombre.toLowerCase().includes(texto);
  });

  mostrar(resultado);
});
