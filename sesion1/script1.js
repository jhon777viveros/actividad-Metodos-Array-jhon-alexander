console.log("hola aprendices adso");
/*session1: variables*/
let edad=25;
edad=30;
let edad=20;
//let edad=20;
let nombre= "jhon"
console.log(nombre);

const PI =3.141598; //const mantiene el valor en todo el programa

//number numerico o decimal
const entero = 50
const deci,al = 31-40;
const negative= -21;
console.log("numeroentero:",entero);

//boleam solo tiene 2 estados falso o verdadero
let estadoactivo=true;
let tienepermiso=false;

//null ausencia intensional del valor
const esultado=null;

//undefined-variable declarada si valor
let sinvalor;
console.log(sinvalor);

//typeof-tipo de valor
console.log(typeof-21);
console.log(typeof "andres");

/*3. operadores aritmeticos */
let a =20;
let a =10;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);

//operadores comparacion
console.log(5 == "5"); //true -igualdad de valor
console.log(5 == "5"); //false igualdad estricta usar siempre
console.log(5 !== 3);// true - diferencia estricta
console.log(10>5);//true
console.log(3<=3); //true

//peradores logicos
console.log("operadores logicos");
let email= 'andres@gmail.com';
let pass = "andres123"
//AND las 2 condiciones deben ser verdaderas

console.log(false && false); //AND o y si correo es v y password v entonces ingreso
console.log(false || false); //OR al menos una condicion debe ser verdadera
console.log(!true);// NOT niega el valor!

// operadores de asignacion
console.log("operadores de asignacion");

let contador = 0
contador= contador+4;
contador+=4;
contador-=4;
contador++; //incremento en 1
contador--; //decrento en 1
contador.log(contador);

//estructurtas condicionales
//if else

let temperatura = 21;

//si la temperatura es mayor a 35 grados es clima calido
if (temperatura > 35){
console.log("hace mucho calor, temperatura calida")
}else if (temperatura > 25){
    console.log("clima intermedio")
}






// switch case
let dia = "lunes"
switch (dia){
    case " lunes":
    case "martes":
    case " miercoles":
    case " jueves":
    case "viernes":
    console.log(dia,"dia laboral");
    break;//



}

//operador ternario es la simplificacion del if else
    let edad2 = 18
let tarjetacredito=edad>= 18 ? "accseso: permitido": "acceso denegado";
conole.log(tarjetacredito);//? entonces

let mensaje;
if (edad2>18){
    mensaje="mayor edad";
}else{
    mensaje="menor de edad";
}
console.log(mensaje); 


//ejercicio: si nota esta entre 1 y 70 deficiente sino si esta entre 70 y 100  aprobado
let nota = 75
 let mensaje;
 if (nota >=1 && nota <=70){
    mensaje="deficiente"
 }else{
    mensaje="aprobado"
 }
 console.log(mensaje)







