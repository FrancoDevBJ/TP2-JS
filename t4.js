//T4

let sumaDeNumeros = 0;
let entradaUsuario;

do{
    entradaUsuario = +prompt("Ingresa los numeros para sumar. Presiona 'Cancelar' para salir.");
    
    if (entradaUsuario === null) {
        break;
    }

    let numero = Number(entradaUsuario);

    if (isNaN(numero) || entradaUsuario.trim() === ""){
        alert("¡Error! Ingresa un número válido.");
    } else {
        sumaDeNumeros += entradaUsuario;
    }

} while (true);

alert(`La suma total de los números es: ${sumaDeNumeros}`);