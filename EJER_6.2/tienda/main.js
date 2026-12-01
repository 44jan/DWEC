import { productos } from './productos.js';
import {
  agregarProducto,
  corregirProducto,
  retirarProducto,
  reponerStock,
  venderUnidades,
  cambiarOferta,
  aplicarDescuento,
  obtenerProductoPorId,
  buscarProductosPorNombre,
  filtrarPorCategoria,
  productosEnOferta,
  productosAgotados,
  ordenarProductos,
  contarPorCategoria,
  calcularValorAlmacen,
  calcularUnidadesTotales,
  calcularPrecioMedio,
  obtenerProductoMasCaro,
  resumirTienda,
  validarProducto,
} from './servicio-productos.js';

// Ayuda para ver solo los nombres de una lista
const nombres = (lista) => lista.map((producto) => producto.nombre);

console.log('--- obtenerProductoPorId ---');
// Espero: el Monitor 27"
console.log(obtenerProductoPorId(productos, '3'));
// Caso límite. Espero: null
console.log(obtenerProductoPorId(productos, 99));

console.log('--- buscarProductosPorNombre ---');
// Espero: Monitor 27" y Monitor 24"
console.log(nombres(buscarProductosPorNombre(productos, 'monitor')));
// Caso límite (texto vacío). Espero: los 8 productos
console.log(buscarProductosPorNombre(productos, '').length);
// Caso límite (sin coincidencias). Espero: []
console.log(buscarProductosPorNombre(productos, 'xyz'));

console.log('--- filtrarPorCategoria ---');
// Espero: Auriculares Bluetooth y Altavoces 2.1
console.log(nombres(filtrarPorCategoria(productos, 'Audio')));
// Caso límite ('Todas'). Espero: 8
console.log(filtrarPorCategoria(productos, 'Todas').length);
// Caso límite (categoría que no existe). Espero: []
console.log(filtrarPorCategoria(productos, 'Juegos'));

console.log('--- productosEnOferta ---');
// Espero: Ratón inalámbrico, Auriculares Bluetooth y Monitor 24"
console.log(nombres(productosEnOferta(productos)));
// Caso límite. Espero: []
console.log(productosEnOferta([]));

console.log('--- productosAgotados ---');
// Espero: Ratón inalámbrico y Webcam HD
console.log(nombres(productosAgotados(productos)));
// Caso límite. Espero: []
console.log(productosAgotados([]));

console.log('--- ordenarProductos ---');
// Espero: Alfombrilla XL, Altavoces 2.1, Auriculares Bluetooth (primeros tres)
console.log(nombres(ordenarProductos(productos, 'nombre')).slice(0, 3));
// Espero: Monitor 27" el primero (precio de mayor a menor)
console.log(nombres(ordenarProductos(productos, 'precio', false)).slice(0, 3));
// Espero: Ratón inalámbrico y Webcam HD primeros (stock de menor a mayor)
console.log(nombres(ordenarProductos(productos, 'stock')).slice(0, 2));
// Caso límite (lista vacía). Espero: []
console.log(ordenarProductos([], 'precio'));

console.log('--- agregarProducto ---');
// Espero: 9 productos y el último es Micrófono USB con id 9
const conNuevo = agregarProducto(productos, { nombre: 'Micrófono USB', categoria: 'Audio', precio: 45, stock: 6, enOferta: false });
console.log(conNuevo.length);
console.log(conNuevo[conNuevo.length - 1]);
// Caso límite (datos incorrectos). Espero: 8 productos, no se añade nada
console.log(agregarProducto(productos, { nombre: '', categoria: 'Juegos', precio: -5, stock: 1, enOferta: false }).length);

console.log('--- validarProducto ---');
// Espero: []
console.log(validarProducto(productos, { nombre: 'Hub USB', categoria: 'Accesorios', precio: 19.9, stock: 10, enOferta: false }));
// Caso límite. Espero: 5 errores (nombre, categoría, precio, stock, enOferta)
console.log(validarProducto(productos, { nombre: '', categoria: 'Juegos', precio: -1, stock: 2.5, enOferta: 'si' }));
// Caso límite (nombre repetido). Espero: ['El nombre ya existe']
console.log(validarProducto(productos, { nombre: 'webcam hd', categoria: 'Periféricos', precio: 30, stock: 1, enOferta: false }));

console.log('--- corregirProducto ---');
// Espero: Ratón inalámbrico con precio 22 y el id sigue siendo 2
console.log(obtenerProductoPorId(corregirProducto(productos, '2', { precio: 22, id: 99 }), 2));
// Caso límite (id que no existe). Espero: true (nada cambia)
console.log(JSON.stringify(corregirProducto(productos, 99, { precio: 1 })) === JSON.stringify(productos));

console.log('--- retirarProducto ---');
// Espero: 7 productos y sin Ratón inalámbrico
console.log(nombres(retirarProducto(productos, 2)));
// Caso límite (id que no existe). Espero: 8
console.log(retirarProducto(productos, 99).length);

console.log('--- reponerStock ---');
// Espero: stock 10 en Ratón inalámbrico (tenía 0)
console.log(obtenerProductoPorId(reponerStock(productos, 2, 10), 2).stock);
// Caso límite (unidades negativas). Espero: stock 0 (no cambia)
console.log(obtenerProductoPorId(reponerStock(productos, 2, -5), 2).stock);

console.log('--- venderUnidades ---');
// Espero: stock 5 en Auriculares Bluetooth (tenía 7)
console.log(obtenerProductoPorId(venderUnidades(productos, 4, 2), 4).stock);
// Caso límite (más unidades que stock). Espero: stock 4 en Monitor 27" (no cambia)
console.log(obtenerProductoPorId(venderUnidades(productos, 3, 10), 3).stock);
// Caso límite (vender justo todo). Espero: stock 0
console.log(obtenerProductoPorId(venderUnidades(productos, 3, 4), 3).stock);

console.log('--- cambiarOferta ---');
// Espero: true (Teclado mecánico pasa a oferta)
console.log(obtenerProductoPorId(cambiarOferta(productos, 1, true), 1).enOferta);
// Espero: false (Ratón inalámbrico sale de oferta)
console.log(obtenerProductoPorId(cambiarOferta(productos, 2, false), 2).enOferta);

console.log('--- aplicarDescuento ---');
// Espero: Auriculares 71.99 y Altavoces 58.5
console.log(filtrarPorCategoria(aplicarDescuento(productos, 'Audio', 10), 'Audio').map((p) => p.nombre + ': ' + p.precio));
// Caso límite (categoría que no existe). Espero: true (nada cambia)
console.log(JSON.stringify(aplicarDescuento(productos, 'Juegos', 10)) === JSON.stringify(productos));
// Caso límite (porcentaje 0). Espero: true (nada cambia)
console.log(JSON.stringify(aplicarDescuento(productos, 'Audio', 0)) === JSON.stringify(productos));

console.log('--- contarPorCategoria ---');
// Espero: { Periféricos: 3, Monitores: 2, Audio: 2, Accesorios: 1 }
console.log(contarPorCategoria(productos));
// Caso límite. Espero: {}
console.log(contarPorCategoria([]));

console.log('--- calcularValorAlmacen ---');
// Espero: 4435.73
console.log(calcularValorAlmacen(productos));
// Caso límite. Espero: 0
console.log(calcularValorAlmacen([]));

console.log('--- calcularUnidadesTotales ---');
// Espero: 60
console.log(calcularUnidadesTotales(productos));
// Caso límite. Espero: 0
console.log(calcularUnidadesTotales([]));

console.log('--- calcularPrecioMedio ---');
// Espero: 91.42
console.log(calcularPrecioMedio(productos));
// Caso límite. Espero: 0
console.log(calcularPrecioMedio([]));

console.log('--- obtenerProductoMasCaro ---');
// Espero: Monitor 27"
console.log(obtenerProductoMasCaro(productos));
// Caso límite. Espero: null
console.log(obtenerProductoMasCaro([]));

console.log('--- resumirTienda ---');
// Espero: 8 productos, 60 unidades, 4435.73 €, media 91.42, 2 agotados, 3 en oferta, más caro Monitor 27"
console.log(resumirTienda(productos));
// Caso límite (lista vacía). Espero: todo a 0, {} y masCaro null
console.log(resumirTienda([]));

console.log('--- ¿Datos originales intactos? ---');
console.table(productos); // deben aparecer exactamente igual que en productos.js
