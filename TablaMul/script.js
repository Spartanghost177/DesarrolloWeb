// Función para generar la tabla NxN
function generarTabla() {

    // Obtener el valor del input
    let n = parseInt(document.getElementById("numero").value);

    // Obtener el contenedor donde se mostrará la tabla
    let resultado = document.getElementById("resultado");

    // Validación: verificar que sea un número válido
    if (isNaN(n) || n <= 0) {
        resultado.innerHTML = "<p>Por favor ingresa un número válido mayor a 0.</p>";
        return;
    }

    // Variable donde construiremos la tabla HTML
    let tablaHTML = "<table>";

    // Ciclo para filas
    for (let i = 1; i <= n; i++) {

        tablaHTML += "<tr>";

        // Ciclo para columnas
        for (let j = 1; j <= n; j++) {

            // Multiplicación
            let valor = i * j;

            // Crear celda
            tablaHTML += `<td>${valor}</td>`;
        }

        tablaHTML += "</tr>";
    }

    tablaHTML += "</table>";

    // Mostrar la tabla en el HTML
    resultado.innerHTML = tablaHTML;
}