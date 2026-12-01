# Paso 1 · Conocer los datos

## Ficha técnica de los campos

| Campo | Tipo | Ejemplo | Reglas |
| --- | --- | --- | --- |
| id | entero | 2 | Obligatorio, mayor que 0, único. No se repite ni se reutiliza |
| nombre | string | Monitor 27" | Obligatorio, no puede estar vacío ni ser solo espacios, no repetido |
| categoria | string | Audio | Obligatorio. Solo uno de los valores fijos: Accesorios, Audio, Monitores, Periféricos |
| precio | number | 59.9 | Mayor que 0, no puede ser negativo, admite decimales (2 como máximo) |
| stock | entero | 12 | Mayor o igual que 0 (0 = agotado), no puede ser negativo, sin decimales |
| enOferta | boolean | true | Solo puede ser true o false |

## Preguntas

1. **¿Por qué campos tendría sentido ordenar la lista?**
   Por `nombre` (alfabético), por `precio` (de barato a caro o al revés) y por `stock` (unidades). También por `categoria`.

2. **¿Por qué campos tendría sentido filtrar?**
   Por `categoria` (valores fijos), por `enOferta` (true/false), por `stock` (agotados = stock 0) y por `nombre` (buscar un texto).

3. **¿Con qué campos se pueden hacer cálculos?**
   Con `precio` y `stock`, que son numéricos: valor del almacén (precio × stock), unidades totales, precio medio y producto más caro. `id` es un número pero no tiene sentido sumarlo.
