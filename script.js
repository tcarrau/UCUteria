import { catalogo } from './catalogo.js'

// Mostrar productos

const grilla = document.querySelector("#grilla");

function listarProductos(catalogo) {
    grilla.innerHTML = catalogo.map(producto => `
  <article class="producto">
    <div class="producto__img">${producto.img}</div>
    <div class="producto__info">
      <h3>${producto.name}</h3>
      <p>${producto.desc}</p>
      <strong>$${producto.price}</strong>
    </div>
    <button>+</button>
  </article>
`).join("");
}

listarProductos(catalogo);


// Buscador

const texto = document.getElementById("busqueda");

function normalizar(str) {
  return str
    .normalize("NFD")                  // separa la letra de la tilde
    .replace(/[\u0300-\u036f]/g, "")   // borra las tildes sueltas
    .toLowerCase()
    .trim();
}

function buscarProductos(termino) {
    const busqueda = normalizar(termino)

    if (busqueda === "") return catalogo;

    return catalogo.filter(producto =>
        normalizar(producto.name).includes(busqueda)
    );
}

texto.addEventListener("input", () => {
    const resultados = buscarProductos(texto.value);

    if (resultados.length === 0) {
        grilla.innerHTML = `<p class="sin-resultados">No se encontraron productos.</p>`;
    } else {
        listarProductos(resultados);
    }
});