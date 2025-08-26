//T2

let nota;
let calificacion;

while (true) {
    input = prompt("introduce una nota de 0 a 10:");

    if (input === null) {
        alert("Operación cancelada.");
        break;
    }

    nota = parseInt(input);

    if (isNaN(nota)){
        alert("Introduce un número válido.");
        continue;
    }

    if (nota < 0 || nota > 10) {
        alert("Número erróneo.");
        continue;
    }

    break;
}

if (nota >= 0 && nota <= 2) {
    calificacion = "Muy deficiente";
} else if (nota >= 3 && nota <= 4) {
    calificacion = "Insuficiente";
} else if (nota >= 5 && nota <= 6) {
    calificacion = "Suficiente";
} else if (nota === 7) {
    calificacion = "Bien";
} else if (nota >= 8 && nota <= 9) {
    calificacion = "Notable";
} else if (nota === 10) {
    calificacion = "Sobresaliente";
}

if (calificacion){
    alert("La calificación es: " + calificacion);
}