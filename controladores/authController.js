const User = require('../modelos/userModel');
const bcrypt = require('bcrypt');
const saltRounds = 10;

exports.registro = async (req, res) => {
  const { nombre, correo, contrasena } = req.body;
  if (User.buscarPorCorreo(correo)) {
    return res.json({ ok: false, mensaje: 'El correo ya existe.' });
  }
  const contrasenaHasheada = await bcrypt.hash(contrasena, saltRounds);
  User.guardarUsuario({ nombre, correo, contrasena: contrasenaHasheada });
  res.json({ ok: true });
};

exports.login = async (req, res) => {
  const { correo, contrasena } = req.body;
  const usuario = User.buscarPorCorreo(correo);
  if (usuario && await bcrypt.compare(contrasena, usuario.contrasena)) {
    req.session.usuarioId = usuario.correo;
    return res.json({ ok: true, nombre: usuario.nombre });
  }
  res.json({ ok: false, mensaje: 'Correo o contraseña incorrectos.' });
};