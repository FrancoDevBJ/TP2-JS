// T1
let edad;

while (true) {
input = prompt("Ingrese su edad:");

    if (input === null) {
        break;
    }

    edad = parseInt(input);

    if (isNaN(edad)) {
        alert("Por favor, ingrese un número válido.");
        continue;
    }
    
    break;
}

if (edad >= 18) {
    alert("Felicidades! Ya puedes conducir.");
} else if (edad < 18) {
    alert("Lo siento, aún no puedes conducir.");
} else {
    alert("Operación cancelada.");
}