//Ejercicio 2 — [Terminal]
/*Un colegio necesita clasificar a sus estudiantes según su promedio. Crea un arreglo de objetos con 6
estudiantes, cada uno con nombre y promedio (definidos en el código). Recorre el arreglo con for...of y
muestra para cada estudiante su nombre, promedio y categoría: "EXCELENTE" si el promedio es mayor o
igual a 4.5, "BUENO" si está entre 3.5 y 4.4, "BÁSICO" si está entre 3.0 y 3.4, y "BAJO" si es menor a 3.0. Al
finalizar cuenta cuántos estudiantes hay en cada categoría y muéstralo en consola. Usa const para el
arreglo.*/

// creo el arreglo

const estudiantes = [
    { nombre: "Juan", promedio: 4.8 },
    { nombre: "María", promedio: 4.2 },
    { nombre: "Carlos", promedio: 3.6 },
    { nombre: "Ana", promedio: 3.2 },
    { nombre: "Pedro", promedio: 2.8 },
    { nombre: "Luisa", promedio: 4.6 }
];

// creo los contadores

let excelente = 0;
let bueno = 0;
let basico = 0;
let bajo = 0;

//para recorre el arreglo

for (const estudiante of estudiantes) {

    //creo la categoria:
    let categoria = "";

    if (estudiante.promedio >= 4.5) {
        categoria = "EXCELENTE";
        excelente++;
    } else if (estudiante.promedio >= 3.5) {
        categoria = "BUENO";
        bueno++;
    } else if (estudiante.promedio >= 3.0) {
        categoria = "BÁSICO";
        basico++;
    } else {
        categoria = "BAJO";
        bajo++;
    }

    // para llamar las variables y que aparezcan en la consola

    console.log(
        `Nombre: ${estudiante.nombre} | Promedio: ${estudiante.promedio} | Categoría: ${categoria}`
    );
}

console.log("----------------------");
console.log(`Excelente: ${excelente}`);
console.log(`Bueno: ${bueno}`);
console.log(`Básico: ${basico}`);
console.log(`Bajo: ${bajo}`);
