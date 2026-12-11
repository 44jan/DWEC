import { CATEGORIAS, productos } from './productos.js';
import {
  agregarProducto,
  retirarProducto,
  cambiarOferta,
  obtenerProductoPorId,
  buscarProductosPorNombre,
  filtrarPorCategoria,
  ordenarProductos,
  calcularValorAlmacen,
  validarProducto
} from './servicio-productos.js';
import * as vista from './vista.js';

var formulario = document.querySelector('#formulario');
var campoNombre = document.querySelector('#nombre');
var campoCategoria = document.querySelector('#categoria');
var campoPrecio = document.querySelector('#precio');
var campoStock = document.querySelector('#stock');
var campoOferta = document.querySelector('#oferta');
var listaErrores = document.querySelector('#errores');
var buscador = document.querySelector('#buscador');
var filtroCategoria = document.querySelector('#filtro-categoria');
var orden = document.querySelector('#orden');
var resumen = document.querySelector('#resumen');
var cuerpoTabla = document.querySelector('#tabla-productos');

var inventario = productos;

function actualizarVista() {
  var lista = buscarProductosPorNombre(inventario, buscador.value);
  if (filtroCategoria.value === 'todas') {
    lista = filtrarPorCategoria(lista, 'Todas');
  } else {
    lista = filtrarPorCategoria(lista, filtroCategoria.value);
  }
  lista = ordenarProductos(lista, orden.value);

  vista.pintarTabla(lista, cuerpoTabla);
  vista.pintarResumen(lista.length, inventario.length, calcularValorAlmacen(inventario), resumen);
}

vista.rellenarSelect(campoCategoria, CATEGORIAS);
vista.rellenarSelect(filtroCategoria, CATEGORIAS);
actualizarVista();

buscador.addEventListener('input', actualizarVista);

filtroCategoria.addEventListener('change', actualizarVista);

orden.addEventListener('change', actualizarVista);

cuerpoTabla.addEventListener('click', function (evento) {
  var accion = evento.target.getAttribute('data-accion');
  if (accion === null) {
    return;
  }
  var id = evento.target.getAttribute('data-id');
  if (accion === 'borrar') {
    inventario = retirarProducto(inventario, id);
  } else if (accion === 'oferta') {
    var producto = obtenerProductoPorId(inventario, id);
    inventario = cambiarOferta(inventario, id, !producto.enOferta);
  }
  actualizarVista();
});

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();
  var datos = {
    nombre: campoNombre.value.trim(),
    categoria: campoCategoria.value,
    precio: Number(campoPrecio.value),
    stock: Number(campoStock.value),
    enOferta: campoOferta.checked
  };
  var errores = validarProducto(inventario, datos);
  vista.pintarErrores(errores, listaErrores);
  if (errores.length === 0) {
    inventario = agregarProducto(inventario, datos);
    formulario.reset();
    actualizarVista();
  }
});
