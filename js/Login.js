/* ── Login ── */
async function iniciarSesion(evento) {
  evento.preventDefault();

  const correo     = document.getElementById("email").value.trim();
  const contrasena = document.getElementById("password").value.trim();
  const boton      = document.getElementById("boton-login");
  const error      = document.getElementById("mensaje-error");

  error.style.display = "none";
  boton.textContent = "Verificando...";
  boton.disabled = true;

  try {
    const respuesta = await fetch("/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, contrasena }),
    });

    const datos = await respuesta.json();

    if (datos.ok) {
      window.location.href = "/index.html";
    } else {
      error.textContent = datos.mensaje;
      error.style.display = "block";
      boton.textContent = "Entrar al Sistema";
      boton.disabled = false;
    }

  } catch (e) {
    error.textContent = "Error de conexión. Intenta de nuevo.";
    error.style.display = "block";
    boton.textContent = "Entrar al Sistema";
    boton.disabled = false;
  }
}