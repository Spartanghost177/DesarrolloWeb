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
            let mayor = numeros[0];
            let posicion = 0;

            for (let i = 1; i < n; i++) {
                if (numeros[i] > mayor) {
                    mayor = numeros[i];
                    posicion = i;
                }
            }

            console.log("El número mayor es:", mayor);
            console.log("Se encuentra en la posición:", posicion + 1);

            rl.close();
        }
    }

    pedirNumero();
});