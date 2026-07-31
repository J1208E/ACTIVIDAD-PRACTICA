import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


rl.question("Ingrese cualquier dato: ", function(dato){

    let numero = parseFloat(dato);

    console.log(`Dato: ${dato}`);
    console.log(`Resultado de parseFloat: ${numero}`);
    console.log(`Valor retornado por isNaN: ${isNaN(numero)} `);
    rl.close();
});