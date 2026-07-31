
import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese el precio del producto:", function(precio){
    rl.question("Porcentaje de descuento: ", function(descuento){

        let precioProducto = parseFloat(precio);
        let porcentajeDescuento = parseInt(descuento);
        let valorDescuento = precioProducto * porcentajeDescuento/100;
        let preciofinal = precioProducto - valorDescuento;

        console.log(`Precio: $${precioProducto.toFixed(2)}`);
        console.log(`Descuento: ${porcentajeDescuento}%`);
        console.log(`Total: $${preciofinal.toFixed(2)}`);
        
        rl.close();
    });
});