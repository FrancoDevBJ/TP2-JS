//T8

let inputNumero = +prompt("Ingresa un número del 1 al 50 para la pirámide:");

if (isNaN(inputNumero) || inputNumero > 50 || inputNumero < 1) {
    alert("El valor ingresado no es válido. Debe ser un número entre 1 y 50.");
} else {
    for (let fila = 1; fila <= inputNumero; fila++) {
        let linea = "";

        for (let columna = 1; columna <= fila; columna++) {
            linea += columna;
        }

        console.log(linea);
    }
}