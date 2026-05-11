const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("¿Cuántos elementos tendrán los vectores? ", (n) => {
    n = parseInt(n);
    let A = [];
    let B = [];
    let C = [];
    let i = 0;

    function llenarA() {
        if (i < n) {
            rl.question(`A[${i}] = `, (num) => {
                A.push(parseFloat(num));
                i++;
                llenarA();
            });
        } else {
            i = 0;
            llenarB();
        }
    }

    function llenarB() {
        if (i < n) {
            rl.question(`B[${i}] = `, (num) => {
                B.push(parseFloat(num));
                i++;
                llenarB();
            });
        } else {
            sumar();
        }
    }

    function sumar() {
        for (let j = 0; j < n; j++) {
            C[j] = A[j] + B[j];
        }

        console.log("Vector C (resultado):");
        for (let j = 0; j < n; j++) {
            console.log(`C[${j}] = ${C[j]}`);
        }

        rl.close();
    }

    llenarA();
});