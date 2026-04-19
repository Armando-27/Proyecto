/* ── Registro ── */
async function registrarse(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("email").value.trim();
  const contrasena = document.getElementById("password").value.trim();
  const confirmacion = document.getElementById("confirm_password").value.trim();
  const boton = document.getElementById("boton-registro");
  const error = document.getElementById("mensaje-error");
  const exito = document.getElementById("mensaje-exito");

  error.style.display = "none";
  exito.style.display = "none";

  if (contrasena !== confirmacion) {
    error.textContent = "Las contraseñas no coinciden.";
    error.style.display = "block";
    return;
  }

  boton.textContent = "Registrando...";
  boton.disabled = true;

  try {
    const respuesta = await fetch("/registro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, correo, contrasena }),
    });

    const datos = await respuesta.json();

    if (datos.ok) {
      exito.textContent = "Cuenta creada con éxito. Redirigiendo al login...";
      exito.style.display = "block";
      setTimeout(() => {
        window.location.href = "/";;
      }, 2000);
    } else {
      error.textContent = datos.mensaje;
      error.style.display = "block";
      boton.textContent = "Registrarse";
      boton.disabled = false;
    }
    
  } catch (e) {
    error.textContent = "Error de conexión. Intenta de nuevo.";
    error.style.display = "block";
    boton.textContent = "Registrarse";
    boton.disabled = false;
  }
}