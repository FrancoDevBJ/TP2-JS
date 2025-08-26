//T15

let texto = prompt("Ingresa un texto para contar sus vocales:");
let totalVocales = 0;

let textoEnMinusculas = texto.toLowerCase();

for (let i = 0; i < textoEnMinusculas.length; i++) {
  let caracter = textoEnMinusculas[i];

  if (caracter === 'a' || caracter === 'e' || caracter === 'i' || caracter === 'o' || caracter === 'u') {
    totalVocales++;
  }
}
    alert("El texto tiene " + totalVocales + " vocales.");