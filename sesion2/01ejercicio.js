let carritp=[];
function mostrarcarrito(){
    if(carrito.length==0){
        console.log("carrito vacio")
        return;
    }
    console.log(`carrito(${carrito.length}items):[${carrito.join(", ")}])`);
}
mostrarcarrito();

//agregar productos
carrito.push("portatil asus");
carrito.push("mouse");
carrito.push("memoria usb");
carrito.push("adaptador hdmi");
carrito.push("ssid");
mostrarcarrito();
//agregar al inicio productos con un unshift :memoria ram,cable poder


//elimina el ultimo con pop
let eliminado=carrito.pop(); 
console.log(eliminado);
console.log(carrito);
