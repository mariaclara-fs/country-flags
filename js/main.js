import flags from './model/flags.js';

const main = document.querySelector('main');

function mostrarBandeiras() {
  let conteudo = '';

  for (let flag of flags) {
    conteudo += `
      <div class="flag col-2 my-2 text-center">
        <img src="${flag.image}" alt="${flag.name}">
        <p>${flag.name}</p>
      </div>
    `;
  }

  main.innerHTML = conteudo;
}

mostrarBandeiras();