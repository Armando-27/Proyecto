const express = require('express');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const app = express();

app.use(express.json());

app.use(session({
  secret: '10811', 
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } 
}));

// server.js
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'login.html'));
});



//Protección de archivos críticos
app.get(['/server.js', '/usuarios.json', '/package.json', '/.env'], (req, res) => {
  res.status(403).send('Acceso denegado por seguridad.');
});

app.get('/index.html', protegerRuta, (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.use(express.static(__dirname, { index: false }));


// ── RUTA DE CHECKOUT ──

app.post('/checkout', (req, res) => {
  const { nombre, total } = req.body;
  console.log(`\n🛒 Pedido recibido de: ${nombre} | Total: $${total}`);

  res.json({
    message: `¡Pedido procesado con éxito! Gracias por tu compra, ${nombre}.`,
    orderId: `#PCB-${Math.floor(10000 + Math.random() * 90000)}`
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor en: http://localhost:${PORT}`);
});


/* ── Leer y guardar usuarios desde archivo JSON ── */
function obtenerUsuarios() {
  const ruta = path.join(__dirname, 'usuarios.json');
  if (!fs.existsSync(ruta)) fs.writeFileSync(ruta, '[]');
  return JSON.parse(fs.readFileSync(ruta, 'utf8'));
}

function guardarUsuarios(usuarios) {
  const ruta = path.join(__dirname, 'usuarios.json');
  fs.writeFileSync(ruta, JSON.stringify(usuarios, null, 2));
}
// Middleware para proteger rutas
function protegerRuta(req, res, next) {
  if (req.session.usuarioId) {
    next(); // Si hay sesión, permite pasar
  } else {
    res.redirect('/'); // Si no, manda al login
  }
}


const bcrypt = require('bcrypt');
const saltRounds = 10; // Nivel de seguridad

/* ── Ruta: Registro (Con Hashing) ── */
app.post('/registro', async (req, res) => {
  const { nombre, correo, contrasena } = req.body;
  const usuarios = obtenerUsuarios();

  if (usuarios.find(u => u.correo === correo)) {
    return res.json({ ok: false, mensaje: 'El correo ya existe.' });
  }

  // Encriptamos la contraseña antes de guardarla
  const contrasenaHasheada = await bcrypt.hash(contrasena, saltRounds);

  usuarios.push({ nombre, correo, contrasena: contrasenaHasheada });
  guardarUsuarios(usuarios);

  res.json({ ok: true });
});

/* ── Ruta: Login Única y Funcional ── */
app.post('/login', async (req, res) => {
  const { correo, contrasena } = req.body;
  const usuarios = obtenerUsuarios();
  const usuario = usuarios.find(u => u.correo === correo);

  if (usuario) {
    const coinciden = await bcrypt.compare(contrasena, usuario.contrasena);
    if (coinciden) {
      // IMPORTANTE: Guardar la sesión antes de responder
      req.session.usuarioId = usuario.correo; 
      return res.json({ ok: true, nombre: usuario.nombre });
    }
  }
  res.json({ ok: false, mensaje: 'Correo o contraseña incorrectos.' });
});

/* ── Ruta: Logout ── */
app.get('/logout', (req, res) => {
    // Destruye la sesión en el servidor
    req.session.destroy((err) => {
        if (err) {
            console.log("Error al cerrar sesión:", err);
            return res.redirect('/index.html');
        }
        // Limpia la cookie del navegador
        res.clearCookie('connect.sid'); 
        // Redirige al login para que no pueda volver atrás
        res.redirect('/'); 
    });
});