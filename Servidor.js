const express = require('express');
const cors = require('cors');
const app = express();
const usuariorutas = require('./vista/UsuarioRutas');//trae toda la informacion que tiene ese archivonpm
const productorutas = require('./vista/ProductoRutas');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/usuarios', usuariorutas);
app.use('/productos', productorutas);

app.listen(4000, () => {
  console.log('Servidor escuchando en http://localhost:4000');
});