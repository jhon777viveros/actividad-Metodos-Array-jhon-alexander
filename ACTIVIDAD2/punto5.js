//Ejercicio 5 — [Terminal]
/*Un restaurante registra los pedidos del día en un arreglo de objetos con mesa, plato y valor (mínimo 5
pedidos). Usa find para localizar el primer pedido cuyo valor supere $50.000 e imprímelo. Usa filter para
obtener todos los pedidos con valor menor o igual a $50.000. Usa reduce para calcular el total recaudado
en el día. Muestra en consola: el primer pedido costoso encontrado, la lista de pedidos económicos y el
total del día. Todos los valores monetarios con toLocaleString("es-CO").*/


// Arreglo de pedidos

const pedidos = [
    { mesa: 1, plato: "Bandeja Paisa", valor: 45000 },
    { mesa: 2, plato: "Carne Asada", valor: 55000 },
    { mesa: 3, plato: "Pescado Frito", valor: 38000 },
    { mesa: 4, plato: "Parrillada", valor: 70000 },
    { mesa: 5, plato: "Hamburguesa", valor: 30000 }
];

// 1. find - Buscar el primer pedido mayor a $50.000

let pedidoCostoso = pedidos.find(p => p.valor > 50000);

console.log("Primer pedido costoso:");
console.log(pedidoCostoso);

// 2. filter - Pedidos de $50.000 o menos

let pedidosEconomicos = pedidos.filter(p => p.valor <= 50000);

console.log("Pedidos económicos:");
console.log(pedidosEconomicos);

// 3. reduce - Calcular el total recaudado

let total = pedidos.reduce(
    (acumulador, p) => acumulador + p.valor,
    0
);

//mostrar los resultados 

console.log(
    `Total del día: $${total.toLocaleString("es-CO")}`
);