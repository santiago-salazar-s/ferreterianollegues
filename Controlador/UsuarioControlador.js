const modelo = require('../modelo/UsuarioModelo');// los dos puntos da la orden para que se salga de controlador y llegue a la carpeta modelo

const obtenerUsuarios = (req, res) => {//funcion para obtener medicos y mostrarlos todos
  const usuarios = modelo.getAllUsuarios();
  res.json(usuarios);
};

const crearUsuario = (req, res) => {
  const { t1 :idUsuario, t2 :documento, t3 :nombres,t4 :telefono } = req.body;

  if (modelo.getUsuarioById(idUsuario)) {
    return res.status(400).json({ error: 'El usuario ya existe' });
  }

  const nuevo = {
    idUsuario,
    nombres,
    documento,
    telefono
  };

  const usuarioCreado = modelo.addUsuario(nuevo);
  res.status(201).json(usuarioCreado);
};

const actualizarUsuario = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  const actualizado = modelo.updateUsuario(id, data);
  if (!actualizado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json(actualizado);
};

const eliminarUsuario = (req, res) => {
  const id = req.params.idUsuario;

  const eliminado = modelo.deleteUsuario(id);
  if (!eliminado) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json({ mensaje: 'Usuario eliminado', Usuario: eliminado });
};

module.exports = {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
};