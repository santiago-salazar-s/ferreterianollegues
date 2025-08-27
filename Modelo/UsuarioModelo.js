let usuarios = [];//Crea el arreglo

const getAllUsuarios = () => usuarios;

const getUsuarioById = (idUsuario) =>//una busqueda por ID , que por medio de un parametro muestra el resultado
  usuarios.find(m => m.idUsuario === idUsuario);

const addUsuario = (usuario) => {//funcion para agregar al arreglo usuarios
  usuarios.push(usuario);
  return usuario;
};

const updateUsuario = (idUsuario, data) => {//funcion que modifica los datos de arreglo de medicos
  const index = usuarios.findIndex(m => m.idUsuario === idUsuario);
  if (index === -1) return null;

  usuarios[index] = { ...usuarios[index], ...data };
  return usuarios[index];
};

const deleteUsuario = (idUsuario) => {//elimina un medico
  const index = usuarios.findIndex(m => m.idUsuario === idUsuario);
  if (index === -1) return null;

  const eliminado = usuarios.splice(index, 1);
  return eliminado[0];
};

module.exports = {//cuando el controlador entre devuelva uno de los datos que se pida
  getAllUsuarios,
  getUsuarioById,
  addUsuario,
  updateUsuario,
  deleteUsuario
};