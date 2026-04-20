const express = require('express');
const session = require('express-session');
const path = require('path');

// 1. Importación de Rutas
const authRoutes = require('./rutas/authRoutes');
const shopRoutes = require('./rutas/shopRoutes');

const app = express();

// 2. Middlewares de Configuración
app.use(express.json());
app.use(session({
  secret: '10811',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } 
}));

// 3. RUTAS DE NAVEGACIÓN (Deben ir primero para evitar el Error de Conexión)
// Al poner esto aquí, obligamos al servidor a mostrar el login antes que nada
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/registro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'registro.html'));
});

app.get('/tienda', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 4. Conexión de Lógica (API)
app.use('/', authRoutes);
app.use('/', shopRoutes);

// 5. Protección de archivos críticos
app.get(['/server.js', '/usuarios.json', '/package.json', '/.env'], (req, res) => {
  res.status(403).send('Acceso denegado.');
});

// 6. Servir archivos estáticos (DESPUÉS de las rutas principales)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/css', express.static(path.join(__dirname, 'css')));
app.use('/js', express.static(path.join(__dirname, 'js')));
app.use('/pc-builder', express.static(path.join(__dirname, 'pc-builder')));

// 7. Ruta de Logout
app.get('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).send('Error');
    res.clearCookie('connect.sid');
    res.redirect('/'); // Esto ahora sí te mandará al login correctamente
  });
});

// Lanzamiento
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor en: http://localhost:${PORT}`);
});