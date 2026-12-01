const libros = [
  { titulo: "Cien años de soledad", autor: "García Márquez", paginas: 410, categoria: "Ficción", precio: 25.00 },
  { titulo: "El poder del ahora", autor: "Eckhart Tolle", paginas: 235, categoria: "Autoayuda", precio: 15.50 },
  { titulo: "El código Da Vinci", autor: "Dan Brown", paginas: 689, categoria: "Misterio", precio: 12.75 },
  { titulo: "1984", autor: "George Orwell", paginas: 328, categoria: "Ficción", precio: 18.00 },
  { titulo: "Sapiens", autor: "Yuval Noah Harari", paginas: 498, categoria: "Historia", precio: 30.00 }
];

// forEach: recorre cada libro solo para hacer algo (imprimir). No crea array nuevo
libros.forEach((libro) => {
    // Plantilla con backticks: ${} mete el valor de la variable dentro del texto
    console.log(`El libro ${libro.titulo} tiene ${libro.paginas} páginas.`);
});

// map: crea array nuevo transformando cada libro. ({ titulo, autor }) saca solo esas dos propiedades
// El => ({ ... }) con paréntesis es para devolver un objeto
const titulosYAutores = libros.map(({ titulo, autor }) => ({ titulo, autor }));

// Imprime el array nuevo (5 elementos)
console.log(titulosYAutores);

// filter: array nuevo solo con los libros que cumplen la condición (true se queda, false se descarta)
// === compara valor y tipo. Ojo con la tilde de 'Ficción'
const librosDeFiccion = libros.filter((libro) => libro.categoria === 'Ficción');

// .length da cuántos elementos tiene el array (2)
console.log(librosDeFiccion.length);

// find: devuelve el PRIMER libro que cumple y deja de buscar. Resultado: un objeto, no array
const libroBarato = libros.find((libro) => libro.precio <= 15);

// Como es un objeto, se accede a sus propiedades con punto
console.log(libroBarato.titulo);

// reduce: acumula todo en un valor. acc = acumulador, libro = elemento actual
// El 0 del final es el valor inicial del acumulador
const totalPaginas = libros.reduce((acc, libro) => acc + libro.paginas, 0);

// Suma de todas las páginas
console.log(totalPaginas);

// every: true solo si TODOS cumplen la condición
const todosSonLargos = libros.every((libro) => libro.paginas > 200);

// some: true si AL MENOS UNO cumple la condición
const algunoEsCaro = libros.some((libro) => libro.precio > 28);

// Ambos devuelven booleanos
console.log(todosSonLargos);
console.log(algunoEsCaro);

// Encadenado: filter (más de 400 páginas) -> map (solo el título) -> join (unir en string con ' | ')
// El orden importa: join va al final porque solo funciona con arrays
const resultadoCadena = libros.filter((libro) => libro.paginas > 400).map((libro) => libro.titulo).join(' | ');

// Resultado: un string
console.log(resultadoCadena);

// CREATE: [...tareas] copia todas las tareas y después se añade la nueva al final
// Con spread no se toca el array original (no usar push, que sí lo modifica)
const tareasConNueva = [...tareas, { id: 5, descripcion: 'Investigar nueva librería JS', completada: false }];

console.log(tareasConNueva);

// READ varios: filter con la condición de lo que quiero ver
const pendientes = tareas.filter((tarea) => tarea.completada === false);

console.log(pendientes);

// READ uno: find busca por id y devuelve solo ese objeto
const tareaEspecifica = tareas.find((tarea) => tarea.id === 3);

console.log(tareaEspecifica);

// UPDATE: map recorre todas. Operador ternario: condición ? si se cumple : si no se cumple
// Si es la tarea 4 -> objeto nuevo { ...tarea } copia las propiedades y completada: true sobrescribe la anterior
// Si no es la 4 -> devuelve la tarea tal cual
const tareasActualizadas = tareas.map((tarea) => tarea.id === 4 ? { ...tarea, completada: true } : tarea);

console.log(tareasActualizadas);

// DELETE: filter con !== (distinto) para quedarse con todas menos la id 2
const tareasRestantes = tareas.filter((tarea) => tarea.id !== 2);

console.log(tareasRestantes);

// Encadenado: map (a las pendientes les añade urgente: true) -> filter (quita las completadas)
// Las que ya estaban completadas se descartan, así que urgente solo queda en las pendientes
const pendientesUrgentes = tareas.map((tarea) => tarea.completada === false ? { ...tarea, urgente: true } : tarea).filter((tarea) => tarea.completada === false);

console.log(pendientesUrgentes);

// Ampliación: igual que arriba y un último map que se queda solo con el texto de la descripción
// Resultado: array de strings, ya sin la propiedad urgente
const descripcionesUrgentes = tareas.map((tarea) => tarea.completada === false ? { ...tarea, urgente: true } : tarea).filter((tarea) => tarea.completada === false).map((tarea) => tarea.descripcion);

console.log(descripcionesUrgentes);

// sort sin argumentos ordena como TEXTO (compara carácter a carácter), por eso 100 queda antes que 12
// [...temperaturas] hace una copia para no modificar el original
console.log([...temperaturas].sort());

// Con función de comparación (a, b) => a - b ordena números de menor a mayor
// Si la resta es negativa, a va antes que b
const temperaturasOrdenadas = [...temperaturas].sort((a, b) => a - b);

console.log(temperaturasOrdenadas);

// Objetos: se resta por la propiedad. b - a (al revés) = de mayor a menor
// a - b = menor a mayor
const ranking = [...jugadores].sort((a, b) => b.puntos - a.puntos);

// ranking sale ordenado
console.log(ranking);

// jugadores sigue igual porque se ordenó una copia
console.log(jugadores);

// Texto con tildes y Ñ: localeCompare compara según el idioma, 'es' = español
// Así Á va con la A y Ñ va después de la N
const listadoOficial = [...alumnos].sort((a, b) => a.localeCompare(b, 'es'));

console.log(listadoOficial);