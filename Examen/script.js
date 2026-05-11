//  funciones de conversión (separadas)
const cToF = x => (x * 9/5) + 32;
const cToK = x => x + 273.15;

// 🔹 funciones para mostrar resultado
const mostrarF = () => {
    let c = parseFloat(document.getElementById("celsius").value);
    let resultado = cToF(c);
    document.getElementById("resultado").innerHTML =
        "Fahrenheit: " + resultado + " °F";
};

const mostrarK = () => {
    let c = parseFloat(document.getElementById("celsius").value);
    let resultado = cToK(c);
    document.getElementById("resultado").innerHTML =
        "Kelvin: " + resultado + " K";
};