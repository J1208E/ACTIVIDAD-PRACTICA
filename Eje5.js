import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question("Ingrese cantidad de dinero en dólares: ", function(cantidadDinero){
    rl.question("Tipo de cambio:", function(tipoCambio){

        let cantidad = parseFloat(cantidadDinero);
        let cambio = parseFloat(tipoCambio);

        let euros = cantidad * cambio;

        console.log(`Dolares: ${cantidad}`);
        console.log(`Tipo de cambio: ${cambio.toFixed(2)}`);
        console.log(`Conversión a euro: ${euros}`);
        rl.close();
    });
});