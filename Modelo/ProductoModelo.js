let productos = [];//Crea el arreglo

const getAllProductos = () => productos;

const getProductoById = (idProducto) =>//una busqueda por ID , que por medio de un parametro muestra el resultado
  productos.find(m => m.idProducto === idProducto);

const addProducto = (producto) => {//funcion para agregar al arreglo productos
  productos.push(producto);
  return producto;
};

const updateProducto = (idProducto, data) => {//funcion que modifica los datos de arreglo de productos
  const index = productos.findIndex(m => m.idProducto === idProducto);
  if (index === -1) return null;

  productos[index] = { ...productos[index], ...data };
  return productos[index];
};

const deleteProducto = (idProducto) => {//elimina un prodcuto
  const index = productos.findIndex(m => m.idProducto === idProducto);
  if (index === -1) return null;

  const eliminado = productos.splice(index, 1);
  return eliminado[0];
};

module.exports = {//cuando el controlador entre devuelva uno de los datos que se pida
  getAllProductos,
  getProductoById,
  addProducto,
  updateProducto,
  deleteProducto
};
