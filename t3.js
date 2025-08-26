//T3

let cadenaDeTexto = "";

while (confirm("Ingresa una cadena de texto")){
    let textoIngresado = prompt("Ingresa tu cadena texto:");

    if (textoIngresado !== null && textoIngresado !== "") {
        if (cadenaDeTexto === "") {
            cadenaDeTexto = textoIngresado;
        } else {
            cadenaDeTexto += "-" + textoIngresado;
        }
    }
}

alert(cadenaDeTexto);