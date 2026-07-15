//Ejercicio 8 — [Terminal]
/*Un gimnasio tiene registrados sus clientes en un arreglo de objetos con nombre, edad, plan (1, 2 o 3) y
activo (booleano). Usa filter para obtener solo los clientes activos. Sobre ese resultado usa map para
calcular el precio de cada cliente según su plan (1 = $80.000, 2 = $130.000, 3 = $200.000) aplicando el
descuento correspondiente con if/else if: menores de 18 años 20% de descuento, entre 60 y 99 años 30%
de descuento, los demás sin descuento. El map debe retornar un objeto con nombre, plan y valorFinal.
Usa forEach para imprimir cada resultado y reduce para calcular el ingreso total del mes. Muestra todos
los valores con toLocaleString("es-CO").*/



// Arreglo de clientes

const clientes = [
    { nombre: "Jhon", edad: 17, plan: 1, activo: true },
    { nombre: "María", edad: 25, plan: 2, activo: true },
    { nombre: "Carlos", edad: 65, plan: 3, activo: true },
    { nombre: "Ana", edad: 30, plan: 1, activo: false },
    { nombre: "Pedro", edad: 70, plan: 2, activo: true },
    { nombre: "Luisa", edad: 15, plan: 3, activo: true }
];

// 1. filter - Obtener solo los clientes activos

let activos = clientes.filter(c => c.activo);

console.log("Clientes activos:");
console.log(activos);

// 2. map - Calcular el valor final

let resultados = activos.map(c => {

    let precio = 0;

    if (c.plan == 1) {
        precio = 80000;
    } else if (c.plan == 2) {
        precio = 130000;
    } else {
        precio = 200000;
    }

    if (c.edad < 18) {
        precio = precio * 0.80;
    } else if (c.edad >= 60 && c.edad <= 99) {
        precio = precio * 0.70;
    }

    return {
        nombre: c.nombre,
        plan: c.plan,
        valorFinal: precio
    };
});

// 3. forEach - Mostrar los resultados

resultados.forEach(cliente => {
    console.log(
        `${cliente.nombre} | Plan: ${cliente.plan} | Valor Final: $${cliente.valorFinal.toLocaleString("es-CO")}`
    );
});

// 4. reduce - Calcular el ingreso total

let total = resultados.reduce(
    (acumulador, cliente) => acumulador + cliente.valorFinal,
    0
);

//mostrar los resultados

console.log("----------------------");
console.log(`Ingreso total: $${total.toLocaleString("es-CO")}`);