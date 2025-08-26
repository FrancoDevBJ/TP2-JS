//T14

let texto = prompt("Ingresa un texto:");
let textoConGuiones = "";

for (let i = 0; i < texto.length; i++) {

  textoConGuiones += texto[i];

  if (i < texto.length - 1) {
    textoConGuiones += "-";
  }
}

alert(textoConGuiones);