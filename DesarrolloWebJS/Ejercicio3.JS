const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa el primer número: ", (num1) => {
    rl.question("Ingresa el segundo número: ", (num2) => {
        num1 = parseInt(num1);
        num2 = parseInt(num2);

        let resultado = 0;

        for (let i = 0; i < num2; i++) {
            resultado += num1;
        }

        console.log("El resultado es: " + resultado);

        rl.close();
    });
});