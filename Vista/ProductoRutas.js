const express = require('express');
const router = express.Router();//crea rutas dinamicas atravez de router 
const productocontrolador = require('../controlador/ProductoControlador');

router.get('/', productocontrolador.obtenerProductos);//get para consultar datos
router.post('/', productocontrolador.crearProducto);//post para insertar datos
router.put('/:id', productocontrolador.actualizarProducto);//put para actualizar datos
router.delete('/:idProducto', productocontrolador.eliminarProducto);//delete para eliminar datos

module.exports = router;
