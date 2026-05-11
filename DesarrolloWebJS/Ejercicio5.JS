const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("¿Cuántos números vas a ingresar? ", (n) => {
    n = parseInt(n);
    let suma = 0;
    let contador = 0;

    function pedirNumero() {
        if (contador < n) {
            rl.question(`Ingresa el número ${contador + 1}: `, (num) => {
                suma += parseFloat(num);
                contador++;
                pedirNumero();
            });
        } else {
            let media = suma / n;
            console.log("La media es: " + media);
            rl.close();
        }
    }

    pedirNumero();
});