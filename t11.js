//T11

let nombres = [];
let edades = [];

for (let i = 0; i < 3; i++) {
  let nombre = prompt("Ingresa el nombre de la persona #" + (i + 1));
  let edad = +prompt("Ingresa la edad de " + nombre);

  nombres.push(nombre);
  edades.push(edad);
}

let edadMaxima = Math.max(...edades);

let indiceEdadMaxima = edades.indexOf(edadMaxima);

let nombreMayor = nombres[indiceEdadMaxima];

alert("La persona de mayor edad es " + nombreMayor + " con " + edadMaxima + " años.");