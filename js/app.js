/* ── Datos ── */
const productos = [
  { id: 1, categoria: "gpus", marca: "NVIDIA", nombre: "RTX 4090 Gaming OC", especificaciones: "24GB GDDR6X", precio: 1899.99, etiqueta: "Solo 5", claseEtiqueta: "badge-warn", icono: "🎮" },
  { id: 2, categoria: "gpus", marca: "NVIDIA", nombre: "RTX 4080 Super", especificaciones: "16GB GDDR6X", precio: 1199.99, etiqueta: "En stock", claseEtiqueta: "badge-ok", icono: "🖥️" },
  { id: 3, categoria: "gpus", marca: "AMD", nombre: "RX 7900 XTX", especificaciones: "24GB GDDR6", precio: 999.99, etiqueta: "Solo 8", claseEtiqueta: "badge-warn", icono: "🔥" },
  { id: 4, categoria: "cpus", marca: "INTEL", nombre: "Core i9-14900K", especificaciones: "24 Cores / 6.0GHz", precio: 589.00, etiqueta: "En stock", claseEtiqueta: "badge-ok", icono: "⚡" },
  { id: 5, categoria: "cpus", marca: "AMD", nombre: "Ryzen 7 7800X3D", especificaciones: "8 Cores / 3D V-Cache", precio: 449.00, etiqueta: "Solo 3", claseEtiqueta: "badge-warn", icono: "🚀" },
  { id: 6, categoria: "ram", marca: "CORSAIR", nombre: "Vengeance RGB DDR5", especificaciones: "32GB 6000MHz", precio: 119.99, etiqueta: "En stock", claseEtiqueta: "badge-ok", icono: "🧠" },
  { id: 7, categoria: "ram", marca: "G.SKILL", nombre: "Trident Z5 Neo", especificaciones: "64GB 6400MHz", precio: 229.99, etiqueta: "Solo 2", claseEtiqueta: "badge-warn", icono: "✨" },
];

const pestanas = [
  { id: "todos", nombre: "Todos" },
  { id: "gpus", nombre: "GPUs" },
  { id: "cpus", nombre: "CPUs" },
  { id: "ram", nombre: "RAM" },
];

let pestanaActiva = "todos";
let carrito = [];
let carritoAbierto = false;

/* ── Pestañas ── */
function renderizarPestanas() {
  document.getElementById("pestanas").innerHTML = pestanas
    .map((p) => `<button class="tab ${pestanaActiva === p.id ? "active" : ""}" onclick="cambiarPestana('${p.id}')">${p.nombre}</button>`)
    .join("");
}

function cambiarPestana(id) {
  pestanaActiva = id;
  renderizarPestanas();
  renderizarCuadricula();
}

/* ── Cuadrícula de productos ── */
function renderizarCuadricula() {
  const filtrados = pestanaActiva === "todos"
    ? productos
    : productos.filter((p) => p.categoria === pestanaActiva);

  document.getElementById("cuadricula").innerHTML = filtrados
    .map((p) => {
      const enCarrito = carrito.some((c) => c.id === p.id);
      return `
      <article class="product-card">
        <div class="product-icon">${p.icono}</div>
        <span class="product-badge ${p.claseEtiqueta}">${p.etiqueta}</span>
        <div class="product-brand">${p.marca}</div>
        <div class="product-name">${p.nombre}</div>
        <div class="product-specs">${p.especificaciones}</div>
        <div class="product-price">$${p.precio.toFixed(2)}</div>
        <button class="add-btn ${enCarrito ? "agregado" : ""}" onclick="alternarArticulo(${p.id})">
          ${enCarrito ? "Añadido ✓" : "+ Añadir"}
        </button>
      </article>`;
    })
    .join("");
}

/* ── Carrito ── */
function alternarArticulo(id) {
  const indice = carrito.findIndex((c) => c.id === id);
  indice >= 0
    ? carrito.splice(indice, 1)
    : carrito.push({ ...productos.find((p) => p.id === id) });
  actualizarCarrito();
  renderizarCuadricula();
}

function actualizarCarrito() {
  document.getElementById("contador-carrito").textContent = carrito.length;
  renderizarArticulosCarrito();
  const total = carrito.reduce((suma, p) => suma + p.precio, 0);
  document.getElementById("total-carrito").textContent = "$" + total.toFixed(2);
  document.getElementById("boton-mostrar-formulario").style.display = carrito.length > 0 ? "block" : "none";
}

function renderizarArticulosCarrito() {
  const elemento = document.getElementById("articulos-carrito");
  if (!carrito.length) {
    elemento.innerHTML = '<div class="carrito-vacio">Tu carrito está vacío</div>';
    return;
  }
  elemento.innerHTML = carrito
    .map((p) => `
    <div class="cart-item">
      <span class="cart-item-icon">${p.icono}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.nombre}</div>
        <div class="cart-item-price">$${p.precio.toFixed(2)}</div>
      </div>
      <button class="remove-btn" onclick="alternarArticulo(${p.id})" title="Eliminar">&#x2715;</button>
    </div>`)
    .join("");
}

function alternarCarrito() {
  carritoAbierto = !carritoAbierto;
  document.getElementById("panel").classList.toggle("open", carritoAbierto);
  document.getElementById("overlay").classList.toggle("show", carritoAbierto);
}

function mostrarFormulario() {
  document.getElementById("formulario-pago").style.display = "flex";
  document.getElementById("boton-mostrar-formulario").style.display = "none";
}

function formatearTarjeta(input) {
  let valor = input.value.replace(/\D/g, "").slice(0, 16);
  input.value = valor.replace(/(.{4})/g, "$1 ").trim();
}

/* ── Checkout ── */
async function procesarPedido() {
  const nombre = document.getElementById("inp-nombre").value.trim();
  const correo = document.getElementById("inp-correo").value.trim();
  const tarjeta = document.getElementById("inp-tarjeta").value.replace(/\s/g, "");
  const cvv = document.getElementById("inp-cvv").value.trim();
  const cajaIA = document.getElementById("caja-ia");
  const boton = document.getElementById("boton-pagar");

  const regexCorreo = /^[a-zA-Z0-9._%+-]+@(gmail|outlook|hotmail|yahoo)\.(com|net|es|org|mx)$/i;

  if (!regexCorreo.test(correo)) {
    cajaIA.textContent = "Solo se aceptan correos de Gmail, Outlook, Hotmail o Yahoo.";
    return;
  }

  if (!nombre || tarjeta.length < 16 || cvv.length < 3) {
    cajaIA.textContent = "Por favor, revisa que tus datos de pago estén completos.";
    return;
  }

  try {
    boton.disabled = true;
    boton.textContent = "Procesando...";
    cajaIA.textContent = "Verificando pedido con IA...";

    const total = carrito.reduce((suma, p) => suma + p.precio, 0);

    const respuesta = await fetch("/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, correo, articulos: carrito, total: total.toFixed(2) }),
    });

    const datos = await respuesta.json();
    const mensaje = datos.message || "Pedido procesado correctamente.";
    const coincidencia = mensaje.match(/#PCB-\d+/);
    const numeroOrden = coincidencia
      ? coincidencia[0]
      : "#PCB-" + Math.floor(10000 + Math.random() * 90000);

    document.getElementById("contenido-carrito").style.display = "none";
    document.getElementById("pantalla-exito").style.display = "flex";
    document.getElementById("mensaje-confirmacion").textContent = mensaje;
    document.getElementById("numero-orden").textContent = numeroOrden;

  } catch (error) {
    cajaIA.textContent = "Error al conectar con la API. Intenta de nuevo.";
    boton.disabled = false;
    boton.textContent = "Procesar pedido";
  }
}

async function cerrarSesion() {
  try {
    window.location.href = '/logout';
  } catch (error) {
    console.error('Error al intentar cerrar sesión:', error);
  }
}
/* ── Reiniciar ── */
function reiniciarTienda() {
  carrito = [];
  carritoAbierto = false;
  document.getElementById("panel").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
  document.getElementById("contenido-carrito").style.display = "flex";
  document.getElementById("pantalla-exito").style.display = "none";
  document.getElementById("formulario-pago").style.display = "none";
  ["inp-nombre", "inp-correo", "inp-tarjeta", "inp-cvv"].forEach(
    (id) => (document.getElementById(id).value = "")
  );
  document.getElementById("boton-pagar").disabled = false;
  document.getElementById("boton-pagar").textContent = "Procesar pedido";
  document.getElementById("caja-ia").textContent = "Ingresa tus datos y te ayudaré a completar tu pedido...";
  actualizarCarrito();
  renderizarCuadricula();
}

/* ── Inicio ── */
renderizarPestanas();
renderizarCuadricula();
actualizarCarrito();