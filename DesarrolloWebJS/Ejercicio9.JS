const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingresa un texto: ", (texto) => {

    console.log("Longitud:", texto.length);
    console.log("En mayúsculas:", texto.toUpperCase());
    console.log("En minúsculas:", texto.toLowerCase());

    rl.close();
});