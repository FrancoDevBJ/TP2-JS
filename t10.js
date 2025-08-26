//T10
let filas = +prompt("Ingresa el número de filas");
let columnas = +prompt("Ingresa el número de columnas");

if (isNaN(filas) || isNaN(columnas) || filas < 1 || columnas < 1) {
    alert("Ingresa números válidos mayores a 0 para las filas y columnas.");
} else {
    let numeroTotalDeCeldas = filas * columnas;
    
    document.write("<table>");

    for (let i = 0; i < filas; i++) {
        document.write("<tr>");

        for (let j = 0; j < columnas; j++) {
            document.write("<td>" + numeroTotalDeCeldas + "</td>");
            numeroTotalDeCeldas--;
        }

        document.write("</tr>");
    }

    document.write("</table>");
}