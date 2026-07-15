//Ejercicio 6 — [Terminal]
/*Una librería mantiene su carrito de compras como un arreglo de objetos con titulo, autor y precio. Inicia
el arreglo con 3 libros definidos en el código. Luego usa push para agregar 2 libros más al final. Usa pop
para eliminar el último libro agregado e imprime cuál fue eliminado. Usa map para crear un arreglo solo
con los títulos de los libros restantes e imprímelo. Finalmente usa reduce para calcular el total a pagar y
muéstralo con toLocaleString("es-CO"). Muestra el estado del carrito después de cada operación.*/


// Carrito de compras

const carrito = [
    { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", precio: 65000 },
    { titulo: "El Principito", autor: "Antoine de Saint-Exupéry", precio: 35000 },
    { titulo: "Don Quijote", autor: "Miguel de Cervantes", precio: 80000 }
];

console.log("Carrito inicial:");
console.log(carrito);

// Agregar 2 libros

carrito.push(
    { titulo: "La Odisea", autor: "Homero", precio: 50000 },
    { titulo: "El Alquimista", autor: "Paulo Coelho", precio: 45000 }
);

console.log("Después de agregar libros:");
console.log(carrito);

// Eliminar el último libro

let eliminado = carrito.pop();

console.log("Libro eliminado:");
console.log(eliminado);

console.log("Carrito después de eliminar:");
console.log(carrito);

// Crear un arreglo solo con los títulos

let titulos = carrito.map(libro => libro.titulo);

console.log("Títulos de los libros:");
console.log(titulos);

// Calcular el total a pagar

let total = carrito.reduce(
    (acumulador, libro) => acumulador + libro.precio,
    0
);

//mostrar los resultados

console.log(
    `Total a pagar: $${total.toLocaleString("es-CO")}`
);