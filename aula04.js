const prompt = require('prompt-sync')();

let primeiroValor = Number(prompt('Digite o primeiro valor: '));
let segundoValor = Number(prompt('Digite o segundo valor: '));

let opcao = Number(prompt ('1 - Para somar os dois valores\n2 - Para subtrair o primeiro valor do segundo\n3 - Para multiplicar os dois valores\n4 - Para dividir o primeiro valor pelo segundo: '));

let resultado = 0;

/*if (opcao == 1) {
    resultado = primeiroValor + segundoValor;
    console.log('O resultado da soma é: ' + resultado);
}  else if (opcao == 2) {
    resultado = primeiroValor - segundoValor;
    console.log('O resultado da subtração é: ' + resultado);
} else {
    console.log('Opção inválida!');
}*/

switch (opcao) {
    case 1:
        resultado = primeiroValor + segundoValor;
        console.log('O resultado da soma é: ' + resultado);
        break;  
    case 2:
        resultado = primeiroValor - segundoValor;
        console.log('O resultado da subtração é: ' + resultado);
        break;
    case 3:
        resultado = primeiroValor * segundoValor;
        console.log('O resultado da multiplicação é: ' + resultado);
        break;
    case 4:
        resultado = primeiroValor / segundoValor;
        console.log('O resultado da divisão é: ' + resultado);
        break;
    default:
        console.log('Opção inválida!');
}