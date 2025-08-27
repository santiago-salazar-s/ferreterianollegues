const express = require('express');
const router = express.Router();//crea rutas dinamicas atravez de router 
const usuariocontrolador = require('../controlador/UsuarioControlador');

router.get('/', usuariocontrolador.obtenerUsuarios);//get para consultar datos
router.post('/', usuariocontrolador.crearUsuario);//post para insertar datos
router.put('/:id', usuariocontrolador.actualizarUsuario);//put para actualizar datos
router.delete('/:idUsuario', usuariocontrolador.eliminarUsuario);//delete para eliminar datos

module.exports = router;