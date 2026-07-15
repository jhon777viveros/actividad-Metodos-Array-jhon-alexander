//Ejercicio 7 — [Terminal]
/*Una empresa de ventas quiere analizar su desempeño semanal. Crea un arreglo de objetos con las ventas
de 7 días, cada objeto con dia (string) y totalVendido (número). Implementa tres funciones separadas:
calcularTotal(ventas) que use reduce y retorne la suma total de la semana; encontrarMejorDia(ventas) que
use reduce y retorne el objeto del día con mayor venta; filtrarDiasDestacados(ventas, minimo) que use
filter y retorne los días donde totalVendido supera el mínimo recibido como parámetro. Llama las tres
funciones al final e imprime sus resultados. Usa toLocaleString("es-CO") para los valores.*/


// Arreglo de ventas

const ventas = [
    { dia: "Lunes", totalVendido: 350000 },
    { dia: "Martes", totalVendido: 420000 },
    { dia: "Miércoles", totalVendido: 380000 },
    { dia: "Jueves", totalVendido: 500000 },
    { dia: "Viernes", totalVendido: 650000 },
    { dia: "Sábado", totalVendido: 720000 },
    { dia: "Domingo", totalVendido: 480000 }
];

// Función para calcular el total de la semana

function calcularTotal(ventas) {
    return ventas.reduce(
        (acumulador, venta) => acumulador + venta.totalVendido,
        0
    );
}

// Función para encontrar el mejor día

function encontrarMejorDia(ventas) {
    return ventas.reduce(
        (mejor, venta) =>
            venta.totalVendido > mejor.totalVendido ? venta : mejor
    );
}

// Función para filtrar los días destacados

function filtrarDiasDestacados(ventas, minimo) {
    return ventas.filter(
        venta => venta.totalVendido > minimo
    );
}

// Llamar las funciones

let total = calcularTotal(ventas);
let mejorDia = encontrarMejorDia(ventas);
let destacados = filtrarDiasDestacados(ventas, 500000);

// Mostrar resultados

console.log(`Total vendido: $${total.toLocaleString("es-CO")}`);

console.log("Mejor día:");
console.log(mejorDia);

console.log("Días destacados:");
console.log(destacados);