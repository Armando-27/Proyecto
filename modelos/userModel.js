const fs = require('fs');
const path = require('path');

// Apuntamos al archivo usuarios.json
const usuariosPath = path.join(__dirname, '../usuarios.json');

// Función interna para leer el archivo de forma segura
const leerUsuarios = () => {
  try {
    const data = fs.readFileSync(usuariosPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error leyendo usuarios.json:", error);
    // Si hay error o el archivo está vacío, devolvemos un arreglo vacío
    return []; 
  }
};

const User = {
  // 1. Esta es la función que te estaba causando el nuevo error
  obtenerTodos: () => {
    return leerUsuarios();
  },

  // 2. Esta es la función que usas para el Login y para ver si el correo ya existe
  buscarPorCorreo: (correo) => {
    const usuarios = leerUsuarios();
    return usuarios.find(usuario => usuario.correo === correo);
  },

  // 3. Función para guardar un nuevo usuario en el JSON (Seguramente la usas en el registro)
  guardarUsuario: (nuevoUsuario) => {
    const usuarios = leerUsuarios();
    usuarios.push(nuevoUsuario);
    fs.writeFileSync(usuariosPath, JSON.stringify(usuarios, null, 2));
  }
};

// Exportamos el objeto para que el authController lo pueda usar
module.exports = User;