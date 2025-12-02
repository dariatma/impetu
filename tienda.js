
const productosPorCategoria = {
  esenciales: [
    { nombre: "UNO", precio: 550, imagen: "img/productos/Uno_esencial.jpg" },
    { nombre: "Jenga", precio: 1790, imagen: "img/productos/Jenga_esencial.jpg" },
    { nombre: "Ajedrez", precio: 550, imagen: "img/productos/Ajedrez_esencial.jpg" },
    { nombre: "Basta", precio: 990, imagen: "img/productos/Basta_esencial.jpg" },
    { nombre: "Chancho Va", precio: 690, imagen: "img/productos/Chancho_esencial.jpg" },
    { nombre: "Gauchos", precio: 490, imagen: "img/productos/Gauchos_esencial.jpg" },
  ],
  grupales: [
    { nombre: "Dibujala", precio: 1200, imagen: "img/productos/Dibujala_grupal.jpg" },
    { nombre: "Amigos de Mierda", precio: 1190, imagen: "img/productos/Amigos_grupal.jpg" },
    { nombre: "Trivia Yoruga", precio: 890, imagen: "img/productos/Trivia_grupal.jpg" },
    { nombre: "Al Carajo", precio: 390, imagen: "img/productos/Carajo_grupal.jpg" },
    { nombre: "ATR", precio: 1900, imagen: "img/productos/ATR_grupal.jpg" },
    { nombre: "Aprox", precio: 690, imagen: "img/productos/Aprox_grupal.jpg" },
  ],
  estrategicos: [
    { nombre: "Catan", precio: 3690, imagen: "img/productos/Catan_estrategia.jpg" },
    { nombre: "300: Tierra y Agua", precio: 2900, imagen: "img/productos/300_estrategia.jpg" },
    { nombre: "Código Secreto", precio: 2200, imagen: "img/productos/Codigo_estrategia.jpg" },
    { nombre: "Amanecer Rojo", precio: 3600, imagen: "img/productos/Rojo_estrategia.jpg" },
    { nombre: "CULTivate", precio: 3490, imagen: "img/productos/Cultivate_estrategia.jpg" },
    { nombre: "Gran Prix", precio: 390, imagen: "img/productos/Grand_estrategia.jpg" },
  ],
  tematicos: [
    { nombre: "Amazonia", precio: 2700, imagen: "img/productos/Amazonia_tema.jpg" },
    { nombre: "Coyote", precio: 1790, imagen: "img/productos/Coyote_tema.jpg" },
    { nombre: "Dominio de los Elementos", precio: 2700, imagen: "img/productos/Dominio_tema.jpg" },
    { nombre: "La Selva Prohibida", precio: 3300, imagen: "img/productos/Selva_tema.jpg" },
    { nombre: "Cuentos de Buenas Noches para Niñas Rebeldes", precio: 1990, imagen: "img/productos/Cuentos_tema.jpg" },
    { nombre: "Cuzco", precio: 4090, imagen: "img/productos/Cuzco_tema.jpg" },
  ],
  publicaciones: [
    { nombre: "Turno - Tomo 1", precio: 250, imagen: "img/productos/Turno1.jpg" },
  ],
};

// 🔹 Mostrar productos de una categoría
function mostrarProductos(categoria) {
  const productos = productosPorCategoria[categoria];
  if (!productos) return;
  renderProductos(productos);
  
  // En móvil, scroll automático a los productos
  if (window.innerWidth <= 768) {
    const cont = document.querySelector('.tienda-productos');
    if (cont) {
      setTimeout(() => {
        cont.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }
}

// Renderiza un array de productos en el contenedor de la tienda
function renderProductos(productos) {
  const contenedor = document.querySelector('.tienda-productos');
  contenedor.innerHTML = ''; // Limpia productos anteriores

  if (!productos || productos.length === 0) {
    contenedor.innerHTML = '<p>No se encontraron productos.</p>';
    return;
  }

  productos.forEach(prod => {
    const div = document.createElement('div');
    div.classList.add('producto');
    div.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h4>${prod.nombre}</h4>
      <p class="precio">$${prod.precio}</p>
      <button class="btn-carrito" onclick="agregarAlCarrito('${prod.nombre}', ${prod.precio}, '${prod.imagen}')">Añadir al carrito</button>
    `;
    contenedor.appendChild(div);
  });
}

// Buscar productos por nombre (busca en todas las categorías)
function buscarProductos(query) {
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    // Si la búsqueda queda vacía, muestra mensaje por defecto
    const cont = document.querySelector('.tienda-productos');
    cont.innerHTML = '<p>Seleccioná una categoría para ver los productos.</p>';
    return;
  }

  // Reunir todos los productos en un solo array
  const todos = Object.keys(productosPorCategoria).reduce((acc, cat) => {
    return acc.concat(productosPorCategoria[cat]);
  }, []);

  const resultados = todos.filter(p => p.nombre.toLowerCase().includes(q));
  renderProductos(resultados);
}

// Función debounce para optimizar la búsqueda al tipear
function debounce(fn, delay) {
  let t;
  return function (...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), delay);
  };
}

// 🛒 Carrito
let carrito = [];

function agregarAlCarrito(nombre, precio, imagen) {
  carrito.push({ nombre, precio, imagen });
  actualizarCarrito();

  // Efecto tintineo: preferimos el icono `.fa-cart-shopping`, si no existe usamos el contenedor `#carrito-contenedor`
  const carritoIcono = document.querySelector('.fa-cart-shopping') || document.getElementById('carrito-contenedor');
  if (carritoIcono) {
    // Reinicia la animación si ya está activa
    carritoIcono.classList.remove('tintinear');
    // Forzar reflow para poder volver a iniciar la animación inmediatamente
    void carritoIcono.offsetWidth;
    carritoIcono.classList.add('tintinear');

    // Quitar la clase cuando termine la animación
    const handler = () => {
      carritoIcono.classList.remove('tintinear');
      carritoIcono.removeEventListener('animationend', handler);
    };
    carritoIcono.addEventListener('animationend', handler);
  }
}

function actualizarCarrito() {
  const lista = document.getElementById('lista-carrito');
  const total = document.getElementById('total');

  if (!lista || !total) return;

  lista.innerHTML = '';
  let suma = 0;

  carrito.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}" style="width:40px; height:40px; object-fit:cover; margin-right:8px;">
      ${item.nombre} - $${item.precio}
    `;
    lista.appendChild(li);
    suma += item.precio;
  });

  total.textContent = `Total: $${suma}`;
}

// 🧺 Mostrar/ocultar carrito
document.querySelector('.fa-cart-shopping').addEventListener('click', () => {
  document.getElementById('carrito-contenedor').classList.toggle('oculto');
});

// Conectar buscador
const buscadorInput = document.querySelector('.barra-buscar input');
if (buscadorInput) {
  const manejador = debounce((e) => {
    buscarProductos(e.target.value);
  }, 250);
  buscadorInput.addEventListener('input', manejador);

  // Buscar al presionar Enter (opcional)
  buscadorInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      buscarProductos(buscadorInput.value);
    }
  });
}


// 🧹 Vaciar carrito
document.getElementById('vaciar-carrito').addEventListener('click', () => {
  carrito = [];
  actualizarCarrito();
});

// Mostrar párrafo inicial al cargar la página
document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.querySelector('.tienda-productos');
  if (contenedor && contenedor.innerHTML.trim() === '') {
    const wrapper = document.createElement('div');
    wrapper.style.width = '100%';
    wrapper.style.display = 'flex';
    wrapper.style.justifyContent = 'center';
    const p = document.createElement('p');
    p.textContent = 'Seleccioná una categoría para ver los productos o utilizá el buscador.';
    wrapper.appendChild(p);
    contenedor.appendChild(wrapper);
  }

  // Control del botón flotante "ir arriba"
  const btnArriba = document.getElementById('btn-arriba');
  if (!btnArriba) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btnArriba.classList.remove('oculto');
    } else {
      btnArriba.classList.add('oculto');
    }
  });

  btnArriba.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});