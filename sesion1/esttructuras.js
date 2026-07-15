//ciclos for, while, do-while
console.log()


//while
let intentos=0;
const MAX_INTENTOS=3;

while(intentos < MAX_INTENTOS){
    console.log('intento',intentos+1,'de',MAX_INTENTOS);
    intentos++;
}

//break y continue
for (let i=0; i<10;i++){
    if (i==4)continue
    if(i==7)break;
    console.log(i);
}

//funciones
//funcion clasica
function saludar(nombre){
    return 'hola tu nombre es,${nombre}';
}

console.log(saludar("Ana Maria"));

//funcion anonima asignada a variable
let calculadorarea=function(base,altura){
    returnbas*altura;
}
console.log(calculadorarea(6,8));

//funciones arrow
let sumar=(val1,val2)=> val1+val2
console.log(sumar(12000,45000));

//parametros
function crearproducto(nombre,precio, stock=5){
    return{nombre,precio,stock};
}
console.log(crearproducto("silla",75000));
console.log(crearproducto("silla",75000,50));

//alcance de una variable
const appnombre = "storeapp";//variable accsesible desde cualquier parte del archivo

function pagoalquiler(){
    let totalfactura=3000000;// variable accsesible dentro de la funcion
}
//console.log('proceso de pago: ${totalfactura}');
// calback una funcion puede recibir como parametro otra funcion
function procesaroperacion(a,b,operacion){
    let resultado=operacion(a,b);
    return 'resultado:${resultado}';
}
let multiplicar=(x,y)=> x*y;
let restar = (x,y)=> x-y;

console.log(procesaroperacion(10,5, multiplicar));
console.log(procesaroperacion(10,5, restar));

