const prompt = require('prompt-sync')();

let numero = Number(prompt('Digite um número para verificar sua tabuada: '));
let contador = 0;

while (contador <= 10) {
    console.log(numero + ' x ' + contador + ' = ' + (numero * contador));
    contador++;
}