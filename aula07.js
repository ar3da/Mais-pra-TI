/*let soma = 0;
let contador = 0;

while (contador <= 10) {
    soma = soma + contador;
    contador++;
}

console.log('A soma dos números de 0 a 10 é: ' + soma);*/

/* const prompt = require('prompt-sync')();

let numero = Number(prompt('Digite um número para verificar sua tabuada: '));
let contador = 0;

while (contador <= 10) {
    console.log(numero + ' x ' + contador + ' = ' + (numero * contador));
    contador++;
}*/ 

/*const prompt = require('prompt-sync')();

let numero = undefined;
let soma = 0;

do {
    numero = Number(prompt('Digite um número para somar ou 0 para encerrar: '));
    soma = soma + numero;
} while (numero !== 0) {
    
if (numero === 0) {
    console.log('Programa encerrado! A soma dos números digitados é: ' + soma);
    }
}*/

let arr = ['Hardwarwe', 'Software', 'Dados'];

arr.push('Redes');

arr.pop('Redes');
console.table(arr);