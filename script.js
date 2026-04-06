// Flujo según actividad
function flujo(actividad, t) {
    switch (actividad) {
        case "ducha": return 8;
        case "lavamanos": return 2.5 + 0.5 * Math.sin(t);
        case "lavadora": return 15 * Math.exp(-t / 10);
        case "riego": return 12 + 2 * Math.sin(t);
        case "fuga": return 1 + 0.2 * Math.cos(t / 2);
        default: return 0;
    }
}

// Integral (regla del trapecio)
function integral(actividad, a, b) {
    let n = 500;
    let h = (b - a) / n;
    let total = 0;

    for (let i = 0; i < n; i++) {
        let x1 = a + i * h;
        let x2 = a + (i + 1) * h;

        total += 0.5 * (flujo(actividad, x1) + flujo(actividad, x2)) * h;
    }

    return total;
}

// Función principal
function calcular() {
    let actividad = document.getElementById("actividad").value;
    let inicio = parseFloat(document.getElementById("inicio").value);
    let fin = parseFloat(document.getElementById("fin").value);

    // Validaciones
    if (isNaN(inicio) || isNaN(fin)) {
        alert("Ingresa valores numéricos válidos.");
        return;
    }

    if (inicio < 0 || fin < 0) {
        alert("El tiempo no puede ser negativo.");
        return;
    }

    if (fin <= inicio) {
        alert("El tiempo final debe ser mayor que el inicial.");
        return;
    }

    let consumo = integral(actividad, inicio, fin);

    // Mostrar resultado
    document.getElementById("resultado").style.display = "block";
    document.getElementById("litros").innerHTML =
        `💧 Consumo total: <b>${consumo.toFixed(2)} litros</b>`;

    dibujarGrafica(actividad, inicio, fin);
}

// Dibujar gráfica
function dibujarGrafica(actividad, a, b) {
    let canvas = document.getElementById("grafica");
    let ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Fondo suave
    ctx.fillStyle = "#f9fcff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Ejes
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 10);
    ctx.lineTo(40, 280);
    ctx.lineTo(480, 280);
    ctx.stroke();

    let escalaX = 440 / (b - a);
    let escalaY = 10;

    // Línea de gráfica
    ctx.strokeStyle = "#009fe3";
    ctx.lineWidth = 2;
    ctx.beginPath();

    let first = true;

    for (let x = a; x <= b; x += 0.05) {
        let y = flujo(actividad, x);

        let px = 40 + (x - a) * escalaX;
        let py = 280 - y * escalaY;

        if (first) {
            ctx.moveTo(px, py);
            first = false;
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.stroke();
}

