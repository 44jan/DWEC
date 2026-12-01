# Paso 2 · Detectar las operaciones

## 1 y 2. Frases «El usuario quiere…» (verbo en negrita)

1. El usuario quiere **añadir** un producto nuevo.
2. El usuario quiere **corregir** los datos de un producto.
3. El usuario quiere **retirar** un producto que ya no vende.
4. El usuario quiere **sumar** unidades al stock de un producto cuando llega mercancía.
5. El usuario quiere **restar** unidades al stock de un producto cuando vende, sin que quede negativo.
6. El usuario quiere **poner** un producto en oferta.
7. El usuario quiere **quitar** un producto de las ofertas.
8. El usuario quiere **aplicar** un descuento a todos los productos de una categoría.
9. El usuario quiere **ver** la ficha de un producto concreto.
10. El usuario quiere **buscar** productos por su nombre.
11. El usuario quiere **ver** solo los productos de una categoría.
12. El usuario quiere **ver** solo los productos en oferta.
13. El usuario quiere **ver** solo los productos agotados.
14. El usuario quiere **ordenar** la lista por nombre, por precio o por unidades.
15. El usuario quiere **saber** cuántos productos tiene de cada categoría.
16. El usuario quiere **calcular** cuánto dinero tiene en el almacén (precio × unidades).
17. El usuario quiere **conocer** cuál es el producto más caro.
18. El usuario quiere **obtener** un resumen general de la tienda.
19. El usuario quiere **comprobar** que un producto nuevo tiene datos correctos antes de darlo de alta.

## 3. Familias

### Cambiar
- Frases 1 a 8
- Funciones: `agregarProducto`, `corregirProducto`, `retirarProducto`, `reponerStock`, `venderUnidades`, `cambiarOferta` (sirve para poner y quitar), `aplicarDescuento`

### Buscar y filtrar
- Frases 9 a 13
- Funciones: `obtenerProductoPorId`, `buscarProductosPorNombre`, `filtrarPorCategoria`, `productosEnOferta`, `productosAgotados`

### Ordenar
- Frase 14
- Función: `ordenarProductos` (una sola, recibe el campo como parámetro)

### Resumir
- Frases 15 a 18
- Funciones: `contarPorCategoria`, `calcularValorAlmacen`, `obtenerProductoMasCaro`, `resumirTienda`

### Validar
- Frase 19
- Función: `validarProducto`

## 4. Repaso: ¿falta algo?

- **Resumir:** el resumen general necesita también las unidades totales y el precio medio, así que añado `calcularUnidadesTotales` y `calcularPrecioMedio`.
- **Cambiar:** al dar de alta un producto el formulario no sabe qué id le toca, así que `agregarProducto` lo calcula (el mayor + 1) y además llama a `validarProducto` para no dar de alta datos incorrectos.
- **Cambiar:** al corregir un producto no se debe poder cambiar su `id`.
- **Ordenar:** falta poder elegir el sentido (ascendente o descendente), se añade como parámetro opcional.
- **Buscar y filtrar:** falta decidir qué pasa con texto vacío y con «todas las categorías» (se anota en el JSDoc).
- **Validar:** además de los datos del producto, hay que comprobar que el nombre no esté repetido.
