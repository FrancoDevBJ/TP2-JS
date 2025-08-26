//T7

let num = +prompt("Escribe un numero que sea entre 1 a 50")

if (num > 50 || isNaN(num)) {
    alert("El número no debe ser mayor a 50. Intenta de nuevo.");
} else {
    for (let fila = num; fila >= 1; fila--) {
        let lineaDeNumeros = "";

        for (let columna = 1; columna <= fila; columna++){
            lineaDeNumeros += fila;
        }
        console.log(lineaDeNumeros);
    }
}