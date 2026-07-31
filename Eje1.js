import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


rl.question("Ingrese nombre del empleado: ", function(nombre){
    rl.question("Horas trabajadas: ", function(horas){
        rl.question("Pago recibido por hora: ", function(pago){

            let horasTrabajadas = parseFloat(horas);
            let pagoHora = parseFloat(pago);
            let salario = horasTrabajadas * pagoHora;

            console.log("\n--- Salario semanal --");
            console.log(`Empleado: ${nombre}`);
            console.log(`Horas trabajadas: ${horas}`);
            console.log(`Salario semanal: ${salario.toFixed(2)}`);
            rl.close();
        });
    });
});