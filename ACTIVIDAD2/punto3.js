//Ejercicio 3 — [Terminal]

/*Una cooperativa registra los pagos mensuales de 5 asociados. Crea un arreglo de objetos con nombre,
cuota mensual y si está al día (booleano al_dia). Usando un switch sobre el mes actual (decláralo como
variable numérica del 1 al 12), muestra un saludo de bienvenida diferente por trimestre: "Bienvenido al
primer trimestre", "Bienvenido al segundo trimestre", etc. Luego recorre el arreglo e imprime el nombre
de cada asociado y su estado: "Al día" o "En mora". Cuenta e imprime cuántos están en mora. Usa const
para el arreglo y let para el mes.*/


// Arreglo de asociados

const asociados = [
    { nombre: "Jhon", cuota: 120000, al_dia: true },
    { nombre: "María", cuota: 100000, al_dia: false },
    { nombre: "Carlos", cuota: 90000, al_dia: true },
    { nombre: "Ana", cuota: 110000, al_dia: false },
    { nombre: "Pedro", cuota: 95000, al_dia: true }
];

// Mes actual
let mes = 7;

// Contador
let mora = 0;

// Saludo según el trimestre
switch (true) {
    case (mes >= 1 && mes <= 3):
        console.log("Bienvenido al primer trimestre");
        break;

    case (mes >= 4 && mes <= 6):
        console.log("Bienvenido al segundo trimestre");
        break;

    case (mes >= 7 && mes <= 9):
        console.log("Bienvenido al tercer trimestre");
        break;

    case (mes >= 10 && mes <= 12):
        console.log("Bienvenido al cuarto trimestre");
        break;
}

// Recorrer el arreglo
for (const asociado of asociados) {

    let estado = "";

    if (asociado.al_dia) {
        estado = "Al día";
    } else {
        estado = "En mora";
        mora++;
    }

    // para que aparescan en console
    console.log(
        `Nombre: ${asociado.nombre} | Estado: ${estado}`
    );
}

console.log("--------------------");
console.log(`Asociados en mora: ${mora}`);