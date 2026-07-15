//Ejercicio 1 — [Terminal]
/*Una empresa de domicilios necesita calcular el costo de entrega de varios pedidos. 
Crea un arreglo con los nombres y pesos (en kg) de 5 pedidos definidos directamente en el código. 
Recorre el arreglo con for...of y para cada pedido determina el costo: 
menos de 1 kg cuesta $4.000, entre 1 y 3 kg cuesta $8.000, y más de 3 kg cuesta $14.000.
 Muestra en consola el nombre del pedido, su peso y su costo. Al finalizar, muestra el total acumulado de todos los costos. 
Usa const para el arreglo y toLocaleString("es-CO") para los valores monetarios.*/

//creo el arreglo

let inventario = [
    {nombre: "reloj", precio: 500000, stock: 1},
    {nombre: "mouse", precio: 80000, stock: 7},
    {nombre: "teclado", precio: 150000, stock: 9},
    {nombre: "armario", precio: 900000, stock: 13},
    {nombre: "poltrona", precio: 1200000, stock: 20}
];

// 1. filter solo productos con el stock

let disponibles = inventario.filter(p => p.stock > 0);
console.log(disponibles);

//2. map - convertir cada objeto en texto legible
let etiquetas = disponibles.map(
    p => `${p.nombre} - $${p.precio.toLocaleString("es-CO")}`
);


//mostrar los resultados

console.log(etiquetas);
console.log("Lista de productos");

etiquetas.forEach(element => {
    console.log(element);
});

