// Importa la lista de categorías válidas (solo se usa para validar)
import { CATEGORIAS } from './productos.js';

// ================= AUXILIARES (sin export, solo se usan dentro del servicio) =================

// Compara ids aunque uno llegue como texto ('3') y otro como número (3)
const mismoId = (a, b) => Number(a) === Number(b);

// Redondea a 2 decimales (evita cosas como 4435.730000001)
const redondear = (numero) => Math.round(numero * 100) / 100;

// Calcula el siguiente id libre: el mayor que haya + 1
const siguienteId = (productos) => productos.reduce((mayor, p) => (p.id > mayor ? p.id : mayor), 0) + 1;

// ================= FAMILIA: CAMBIAR (devuelven Object[] nuevo) =================

/**
 * Añade un producto nuevo al final. El id lo calcula la función.
 * Si el producto no es válido NO se añade y se devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {Object} nuevo Producto sin id: { nombre, categoria, precio, stock, enOferta }
 * @returns {Object[]} Array nuevo
 */
export const agregarProducto = (productos, nuevo) => {
  // Si validarProducto devuelve algún error, no se añade nada
  if (validarProducto(productos, nuevo).length > 0) {
    return [...productos]; // Copia del array tal cual
  }
  // Spread del array + el producto nuevo con su id al final (sin push)
  return [...productos, { ...nuevo, id: siguienteId(productos) }];
};

/**
 * Corrige datos de un producto. El id no se puede cambiar.
 * Si el id no existe se devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} cambios Solo las propiedades a cambiar, ej. { precio: 20 }
 * @returns {Object[]} Array nuevo
 */
export const corregirProducto = (productos, id, cambios) =>
  // map recorre todos; al que coincide le copia sus datos, pisa con los cambios y deja su id
  productos.map((p) => (mismoId(p.id, id) ? { ...p, ...cambios, id: p.id } : p));

/**
 * Retira un producto de la lista.
 * Si el id no existe se devuelve una copia con todos.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array nuevo
 */
export const retirarProducto = (productos, id) =>
  // filter se queda con todos menos el que tiene ese id
  productos.filter((p) => !mismoId(p.id, id));

/**
 * Suma unidades al stock de un producto.
 * Si las unidades no son mayores que 0 o el id no existe, no cambia nada.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number|string} unidades
 * @returns {Object[]} Array nuevo
 */
export const reponerStock = (productos, id, unidades) => {
  // Convierte a número por si llega como texto del formulario
  const cantidad = Number(unidades);
  // Cantidad inválida: devuelve copia sin tocar nada
  if (!(cantidad > 0)) {
    return [...productos];
  }
  // map + spread: al producto con ese id le suma las unidades
  return productos.map((p) => (mismoId(p.id, id) ? { ...p, stock: p.stock + cantidad } : p));
};

/**
 * Resta unidades al stock (venta). El stock nunca queda negativo:
 * si se intentan vender más unidades de las que hay, NO se vende nada
 * y se devuelve una copia sin cambios.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number|string} unidades
 * @returns {Object[]} Array nuevo
 */
export const venderUnidades = (productos, id, unidades) => {
  // Convierte a número por si llega como texto
  const cantidad = Number(unidades);
  // Busca el producto para saber cuánto stock tiene
  const producto = obtenerProductoPorId(productos, id);
  // No existe, cantidad inválida o más de las que hay: no se vende
  if (producto === null || !(cantidad > 0) || cantidad > producto.stock) {
    return [...productos];
  }
  // map + spread: al producto con ese id le resta las unidades
  return productos.map((p) => (mismoId(p.id, id) ? { ...p, stock: p.stock - cantidad } : p));
};

/**
 * Pone o quita un producto de las ofertas.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {boolean} [enOferta=true] true = poner en oferta, false = quitar
 * @returns {Object[]} Array nuevo
 */
export const cambiarOferta = (productos, id, enOferta = true) =>
  // map + spread: sobrescribe enOferta solo en el producto con ese id
  productos.map((p) => (mismoId(p.id, id) ? { ...p, enOferta } : p));

/**
 * Aplica un descuento (%) a todos los productos de una categoría.
 * Los precios se devuelven con 2 decimales.
 * Si el porcentaje no está entre 0 (sin incluir) y 100, no cambia nada.
 * @param {Object[]} productos
 * @param {string} categoria
 * @param {number|string} porcentaje Ej. 10 para un 10 %
 * @returns {Object[]} Array nuevo
 */
export const aplicarDescuento = (productos, categoria, porcentaje) => {
  // Convierte a número por si llega como texto
  const descuento = Number(porcentaje);
  // Porcentaje inválido: copia sin cambios
  if (!(descuento > 0 && descuento <= 100)) {
    return [...productos];
  }
  // map + spread: solo los de esa categoría cambian de precio (redondeado a 2 decimales)
  return productos.map((p) =>
    p.categoria === categoria ? { ...p, precio: redondear(p.precio * (1 - descuento / 100)) } : p
  );
};

// ================= FAMILIA: BUSCAR Y FILTRAR =================

/**
 * Busca UN producto por su id (acepta 3 o '3').
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object|null} El producto o null si no existe
 */
export const obtenerProductoPorId = (productos, id) =>
  // find devuelve el primero que cumple o undefined; ?? null lo convierte en null
  productos.find((p) => mismoId(p.id, id)) ?? null;

/**
 * Busca productos cuyo nombre contenga el texto (sin distinguir mayúsculas).
 * Si el texto está vacío devuelve TODOS los productos.
 * @param {Object[]} productos
 * @param {string} [texto=''] Texto a buscar
 * @returns {Object[]} Array nuevo ([] si no hay coincidencias)
 */
export const buscarProductosPorNombre = (productos, texto = '') => {
  // Quita espacios y pasa a minúsculas para comparar
  const busqueda = texto.trim().toLowerCase();
  // Texto vacío: devuelve todos
  if (busqueda === '') {
    return [...productos];
  }
  // filter con includes: se queda con los que contienen el texto
  return productos.filter((p) => p.nombre.toLowerCase().includes(busqueda));
};

/**
 * Filtra por categoría. Para ver todas se pasa 'Todas' (valor por defecto).
 * @param {Object[]} productos
 * @param {string} [categoria='Todas']
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const filtrarPorCategoria = (productos, categoria = 'Todas') => {
  // 'Todas' significa sin filtro: devuelve copia de todos
  if (categoria === 'Todas') {
    return [...productos];
  }
  // filter por la categoría pedida
  return productos.filter((p) => p.categoria === categoria);
};

/**
 * Devuelve los productos en oferta.
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const productosEnOferta = (productos) => productos.filter((p) => p.enOferta === true);

/**
 * Devuelve los productos agotados (stock 0).
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo ([] si no hay ninguno)
 */
export const productosAgotados = (productos) => productos.filter((p) => p.stock === 0);

// ================= FAMILIA: ORDENAR =================

/**
 * Ordena por un campo ('nombre', 'precio', 'stock'...). No modifica el original.
 * @param {Object[]} productos
 * @param {string} [campo='nombre'] Campo por el que ordenar
 * @param {boolean} [ascendente=true] false = de mayor a menor
 * @returns {Object[]} Array nuevo ordenado ([] si la lista está vacía)
 */
export const ordenarProductos = (productos, campo = 'nombre', ascendente = true) => {
  // 1 si es ascendente, -1 si es descendente (invierte el resultado de la comparación)
  const direccion = ascendente ? 1 : -1;
  // [...productos] copia el array para no modificar el original con sort
  return [...productos].sort((a, b) => {
    // Si el campo es texto, se compara con localeCompare en español
    if (typeof a[campo] === 'string') {
      return a[campo].localeCompare(b[campo], 'es') * direccion;
    }
    // Si es número, se resta (a - b menor a mayor)
    return (a[campo] - b[campo]) * direccion;
  });
};

// ================= FAMILIA: RESUMIR =================

/**
 * Cuenta cuántos productos hay de cada categoría.
 * @param {Object[]} productos
 * @returns {Object} Ej. { Periféricos: 3, Monitores: 2 } ({} si la lista está vacía)
 */
export const contarPorCategoria = (productos) =>
  // reduce construye un objeto: copia el conteo anterior y suma 1 a la categoría actual
  productos.reduce((conteo, p) => ({ ...conteo, [p.categoria]: (conteo[p.categoria] ?? 0) + 1 }), {});

/**
 * Valor del almacén: suma de precio × stock, con 2 decimales.
 * @param {Object[]} productos
 * @returns {number} 0 si la lista está vacía
 */
export const calcularValorAlmacen = (productos) =>
  // reduce acumula precio × stock de cada producto, empezando en 0
  redondear(productos.reduce((total, p) => total + p.precio * p.stock, 0));

/**
 * Unidades totales en stock.
 * @param {Object[]} productos
 * @returns {number} 0 si la lista está vacía
 */
export const calcularUnidadesTotales = (productos) =>
  // reduce suma el stock de cada producto, empezando en 0
  productos.reduce((total, p) => total + p.stock, 0);

/**
 * Precio medio de los productos, con 2 decimales.
 * @param {Object[]} productos
 * @returns {number} 0 si la lista está vacía (evita dividir entre 0)
 */
export const calcularPrecioMedio = (productos) => {
  // Lista vacía: no se puede dividir entre 0
  if (productos.length === 0) {
    return 0;
  }
  // Suma de precios dividida entre el número de productos
  return redondear(productos.reduce((total, p) => total + p.precio, 0) / productos.length);
};

/**
 * Producto más caro.
 * @param {Object[]} productos
 * @returns {Object|null} El producto o null si la lista está vacía
 */
export const obtenerProductoMasCaro = (productos) =>
  // reduce con valor inicial null: se queda con el de mayor precio
  productos.reduce((caro, p) => (caro === null || p.precio > caro.precio ? p : caro), null);

/**
 * Resumen general de la tienda.
 * @param {Object[]} productos
 * @returns {Object} { totalProductos, unidadesTotales, valorAlmacen, precioMedio, agotados, enOferta, porCategoria, masCaro }
 */
export const resumirTienda = (productos) => ({
  // Número de productos distintos
  totalProductos: productos.length,
  // Reutiliza las funciones de arriba en vez de repetir código
  unidadesTotales: calcularUnidadesTotales(productos),
  valorAlmacen: calcularValorAlmacen(productos),
  precioMedio: calcularPrecioMedio(productos),
  // filter + length: cuántos hay agotados y cuántos en oferta
  agotados: productosAgotados(productos).length,
  enOferta: productosEnOferta(productos).length,
  porCategoria: contarPorCategoria(productos),
  masCaro: obtenerProductoMasCaro(productos),
});

// ================= FAMILIA: VALIDAR =================

/**
 * Valida un producto antes de darlo de alta.
 * @param {Object[]} productos Lista actual (para comprobar nombre repetido)
 * @param {Object} producto { nombre, categoria, precio, stock, enOferta }
 * @returns {string[]} Errores ([] si todo es correcto)
 */
export const validarProducto = (productos, producto) => {
  // Array de reglas: cada una tiene su mensaje de error y una función que dice si FALLA
  const reglas = [
    {
      error: 'El nombre es obligatorio',
      falla: (p) => typeof p.nombre !== 'string' || p.nombre.trim() === '',
    },
    {
      error: 'El nombre ya existe',
      falla: (p) =>
        typeof p.nombre === 'string' &&
        productos.some((x) => x.nombre.toLowerCase() === p.nombre.trim().toLowerCase()),
    },
    {
      error: 'La categoría no es válida',
      falla: (p) => !CATEGORIAS.includes(p.categoria),
    },
    {
      error: 'El precio debe ser un número mayor que 0',
      falla: (p) => typeof p.precio !== 'number' || !(p.precio > 0),
    },
    {
      error: 'El stock debe ser un entero mayor o igual que 0',
      falla: (p) => !Number.isInteger(p.stock) || p.stock < 0,
    },
    {
      error: 'enOferta debe ser true o false',
      falla: (p) => typeof p.enOferta !== 'boolean',
    },
  ];
  // filter deja las reglas que fallan y map saca solo su mensaje
  return reglas.filter((regla) => regla.falla(producto)).map((regla) => regla.error);
};
