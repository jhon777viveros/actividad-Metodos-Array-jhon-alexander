  let productos = ["laptop", "mouse", "teclado", "monitor"];

// acceso por índice
console.log(productos[0]);
console.log(productos[2]);
console.log(productos[productos.length - 1]); // monitor
console.log(productos.length); // length cuenta los elementos

let carrito = []; // array vacío

// arreglo de objetos (casos más comunes)
let inventario = [
    { nombre: "laptop", precio: 2300000, stock: 10 }, // objeto
    { nombre: "mouse", precio: 35000, stock: 15 },    // objeto
    { nombre: "teclado", precio: 55000, stock: 20 }   // objeto
];

console.log(inventario[0].nombre);
console.log(inventario[0].precio);
console.log(inventario[0].stock);

// Subtema 2. Métodos básicos (modifican el array original)
let carrito2 = ["portatil lenovo", 3400000];

// 1. push: agregar elementos al final del array
carrito2.push("teclado");
console.log(carrito2);

// 2. pop: elimina y retorna el último elemento
let eliminado = carrito2.pop(); // teclado
console.log(eliminado);
console.log(carrito2);

// 3. unshift: agrega al inicio del array
carrito2.unshift("diademas");
console.log(carrito2);

// 4. shift: elimina y retorna el primer elemento
let primero = carrito2.shift();
console.log(primero);
console.log(carrito2);

// 5. splice: elimina o inserta en cualquier posición
carrito2.splice(1, 0, "webcam");
console.log(carrito2);
carrito2.splice(0, 1);

// Subtema 3. Métodos de iteración (no mutan el array)
// Estos métodos retornan un nuevo array; el original no se modifica.

let precios = [125000, 300000, 450000, 650000];

// 1. forEach: ejecuta una función por cada elemento
precios.forEach((precio, indice) => {
    console.log(`Producto ${indice + 1}: $${precio.toLocaleString("es-CO")}`);
});

// 2. map: transforma cada elemento del array y retorna un nuevo array
let precioIVA = precios.map(precio => Math.round(precio * 1.19));
console.log(precioIVA); // precio con IVA
console.log(precios);   // precio sin cambios

// 3. filter: selecciona elementos en un nuevo array
let premium = precios.filter(precio => precio >= 200000);
console.log(premium);

// 4. find: retorna el primer elemento que coincida con la búsqueda
let busquedadprod = precios.find(precio => precio == 300000);
console.log(busquedadprod);

// 5. reduce: acumula todos los elementos en un solo valor
let sumatotal = precios.reduce((acumulador, precio) => {
    return acumulador + precio;
}, 0);

console.log(`Suma: $${sumatotal.toLocaleString("es-CO")}`);

// reduce para encontrar el máximo valor
let maximo = precios.reduce((max, precio) => precio > max ? precio : max, 0);
console.log(`Máximo: $${maximo.toLocaleString("es-CO")}`);



