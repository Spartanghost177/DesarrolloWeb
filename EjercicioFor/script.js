function calcularSuma() {
    let n = parseInt(document.getElementById("numero").value);
    let suma = 0;

    if (isNaN(n) || n < 1) {
        document.getElementById("resultado").innerText =
            "Ingresa un número válido mayor que 0";
        return;
    }

    for (let i = 1; i <= n; i++) {
        suma += i;
    }

    document.getElementById("resultado").innerText =
        "La suma de los primeros " + n + " números es: " + suma;
}

function suma100() {
    let suma = 0;

    for (let i = 1; i <= 100; i++) {
        suma += i;
    }

    document.getElementById("resultado100").innerText =
        "La suma de los primeros 100 números es: " + suma;
}