import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese precio del producto: ", function(precio){
    rl.question("Ingrese cantidad: ", function(cantidad){

        let precioProducto = parseFloat(precio);
        let cantidadProducto = parseInt(cantidad);
        let totalPagar = precioProducto * cantidadProducto;


        console.log(`Precio: ${precioProducto.toFixed(2)}`);
        console.log(`Cantidad: ${cantidadProducto}`);
        console.log(`Total a pagar: ${totalPagar.toFixed(2)}`);
        rl.close();
    });
});