//Ejercicio 4 — [Terminal]
/*Una tienda de tecnología tiene su inventario en un arreglo de objetos con nombre, precio y stock (mínimo
6 productos, definidos en el código). Usa filter para obtener solo los productos que tienen stock mayor a
0. Luego usa map sobre ese resultado para crear un nuevo arreglo donde cada elemento sea un string con
el formato "Nombre — $Precio" usando toLocaleString("es-CO"). Imprime el arreglo resultante con
forEach. Al final usa reduce para calcular el valor total del inventario disponible (precio × stock de cada
producto con stock > 0) y muéstralo en consola.*/



// Inventario de la tienda

const inventario = [
    { nombre: "Portátil", precio: 2500000, stock: 5 },
    { nombre: "Mouse", precio: 80000, stock: 10 },
    { nombre: "Teclado", precio: 150000, stock: 0 },
    { nombre: "Monitor", precio: 900000, stock: 3 },
    { nombre: "Impresora", precio: 700000, stock: 0 },
    { nombre: "Memoria USB", precio: 50000, stock: 8 }
];

// 1. filter - solo productos con stock mayor a 0

let disponibles = inventario.filter(p => p.stock > 0);
console.log(disponibles);

// 2. map - convertir cada objeto en texto legible

let etiquetas = disponibles.map(
    p => `${p.nombre} - $${p.precio.toLocaleString("es-CO")}`
);

console.log(etiquetas);

// 3. forEach - mostrar cada producto

etiquetas.forEach(p => console.log(p));

// 4. reduce - calcular el valor total del inventario

let total = disponibles.reduce(
    (acumulador, p) => acumulador + (p.precio * p.stock),
    0
);

//mostrar los resultados

console.log(
    `Total del inventario: $${total.toLocaleString("es-CO")}`
);
