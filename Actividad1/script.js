function generarTabla() {
    let n = parseInt(document.getElementById("numero").value);
    let resultado = document.getElementById("resultado");

    if (isNaN(n) || n <= 0) {
        resultado.innerHTML = "<p>Por favor, ingresa un número válido mayor que 0.</p>";
        return;
    }

    let tablaHTML = "<table>";

    tablaHTML += "<tr><th>x</th>";
    for (let i = 1; i <= n; i++) {
        tablaHTML += `<th>${i}</th>`;
    }
    tablaHTML += "</tr>";

    for (let i = 1; i <= n; i++) {
        tablaHTML += `<tr><th>${i}</th>`;

        for (let j = 1; j <= n; j++) {
            tablaHTML += `<td>${i * j}</td>`;
        }

        tablaHTML += "</tr>";
    }

    tablaHTML += "</table>";

    resultado.innerHTML = tablaHTML;
}