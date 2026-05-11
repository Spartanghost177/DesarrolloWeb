const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("¿Cuántos números vas a ingresar? ", (n) => {
    n = parseInt(n);
    let numeros = [];
    let contador = 0;

    function pedirNumero() {
        if (contador < n) {
            rl.question(`Ingresa el número ${contador + 1}: `, (num) => {
                numeros.push(parseFloat(num));
                contador++;
                pedirNumero();
            });
        } else {
            console.log("Los números ingresados son:");

            for (let i = 0; i < numeros.length; i++) {
                console.log(numeros[i]);
            }

            rl.close();
        }
    }

    pedirNumero();
});