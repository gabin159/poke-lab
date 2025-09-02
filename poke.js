'use strict';

const input = document.querySelector('#campo-busqueda');
const form = document.querySelector('#form-busqueda');
const caja = document.querySelector('#resultado');
const listaHistorial = document.querySelector('#historial-lista');

const URL_API = 'https://pokeapi.co/api/v2/pokemon/';
const historial = [];

const normalizar = (str) => str.trim().toLowerCase();

async function solicitarInfo(nombreOId) {
    const url = URL_API + encodeURIComponent(nombreOId);
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('No encontré ese Pokémon.');
    return await resp.json();
}

function mostrandoCarga() {
    caja.innerHTML = '<p>Buscando…</p>';
}

function imprimir(p) {
    const tipoPrincipal = p.types[0].type.name;
    const colores = {
        fire: '#f08030',
        water: '#6890f0',
        grass: '#78c850',
        electric: '#f8d030',
        psychic: '#f85888',
        ice: '#98d8d8',
        dragon: '#7038f8',
        dark: '#705848',
        fairy: '#ee99ac',
        normal: '#a8a878',
        fighting: '#c03028',
        flying: '#a890f0',
        poison: '#a040a0',
        ground: '#e0c068',
        rock: '#b8a038',
        bug: '#a8b820',
        ghost: '#705898',
        steel: '#b8b8d0'
    };
    const color = colores[tipoPrincipal] || '#888';

    const tipos = p.types.map(t => `<span class="badge">${t.type.name}</span>`).join('');
    const habilidades = p.abilities.map(a => a.ability.name).join(', ');
    const stats = p.stats.map(s => `
    <div class="stat"><strong>${s.stat.name}:</strong> ${s.base_stat}</div>
  `).join('');

    caja.innerHTML = `
    <article class="pokemon" style="background:${color}">
      <div class="pokemon-picture">
        <img src="${p.sprites.front_default || ''}" alt="${p.name}" />
        <img src="${p.sprites.back_default || ''}" alt="${p.name} back" />
      </div>
      <div class="pokemon-info">
        <h2>${p.name} <span style="opacity:.8">#${p.id}</span></h2>
        <div class="meta">
          <div><strong>Altura:</strong> ${(p.height / 10).toFixed(1)} m</div>
          <div><strong>Peso:</strong> ${(p.weight / 10).toFixed(1)} kg</div>
          <div><strong>Tipos:</strong> ${tipos || '—'}</div>
          <div><strong>Habilidades:</strong> ${habilidades || '—'}</div>
        </div>
        <div class="stats">${stats}</div>
      </div>
    </article>
  `;

    agregarAlHistorial(p.name);
}

function imprimirError(msg) {
    caja.innerHTML = `<p class="error">${msg}</p>`;
}

function agregarAlHistorial(nombre) {
    if (!historial.includes(nombre)) {
        historial.push(nombre);
        const li = document.createElement('li');
        li.textContent = nombre;
        listaHistorial.appendChild(li);
    }
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const consulta = normalizar(input.value);

    if (!consulta) {
        imprimirError('Escribe un nombre o número primero ');
        input.focus();
        return;
    }

    mostrandoCarga();

    try {
        const pokemon = await solicitarInfo(consulta);
        imprimir(pokemon);
    } catch (err) {
        imprimirError(err.message || 'Ocurrió un error. Intenta de nuevo.');
    }
});
