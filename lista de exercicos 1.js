/*LlSTA DE TAREFAS 1 - T1/2026

1. Escreva um programa que pergunte a nota de um aluno (de 0 a 10). Exiba se o
aluno foi Aprovado (nota maior ou igual a 7), em Recuperação (nota entre 5 e 6.9)
ou Reprovado (nota menor que 5).*/

/*const prompt = require('prompt-sync')();

let nota = Number(prompt('Digite a nota do aluno (0 a 10): '));

if (nota >= 7) {
    console.log('Aluno Aprovado!');
} else if (nota >= 5 && nota < 7) {
    console.log('Aluno em Recuperação!');
} else {
    console.log('Aluno Reprovado!');
}*/

/*2. Crie um programa que pergunte o ano de nascimento de uma pessoa e calcule
sua idade. Com base na idade, exiba se ela é criança (até 12 anos), adolescente
(de 13 a 17 anos), adulta (de 18 a 59 anos) ou idosa (60 anos ou mais).*/

/*const prompt = require('prompt-sync')();

let anoNascimento = Number(prompt('Digite o ano de nascimento: '));
let anoAtual = new Date().getFullYear();
let idade = anoAtual - anoNascimento;

if (idade <= 12) {
    console.log('Criança');
} else if (idade <= 17) {
    console.log('Adolescente');
} else if (idade <= 59 && idade >= 18) {
    console.log('Adulta');
} else {
    console.log('Idosa');
}*/

/*3. Escreva um programa que pergunte o salário mensal de um funcionário e o
percentual de aumento concedido pela empresa. Caso o salário seja menor que
R$ 1.500,00, o percentual de aumento deve ser dobrado automaticamente. Exiba o
novo salário do funcionário.*/
/*const prompt = require('prompt-sync')();

let salario = Number(prompt('Digite o salário mensal do funcionário: R$ '));
let percentualAumento = Number(prompt('Digite o percentual de aumento concedido pela empresa: '));

if (salario < 1500) {
    percentualAumento = percentualAumento * 2;
}
let novoSalario = salario + (salario * percentualAumento / 100);
console.log(`Novo salário: R$ ${novoSalario.toFixed(2*/

/*4. Crie um programa que leia três números inteiros e exiba o maior deles, sem utilizar
funções prontas como Math.max().*/
/*const prompt = require('prompt-sync')();

let num1 = Number(prompt('Digite o primeiro número inteiro: '));
let num2 = Number(prompt('Digite o segundo número inteiro: '));
let num3 = Number(prompt('Digite o terceiro número inteiro: '));

let maior = num1;

if (num2 > maior) {
    maior = num2;
}
if (num3 > maior) {
    maior = num3;
}
console.log(`O maior número é: ${maior}`);*/

/*5. Uma loja oferece desconto progressivo conforme o valor da compra. Faça um
programa que leia o valor total de uma compra e aplique as seguintes regras:
compras abaixo de R$ 100,00 não têm desconto; compras entre R$ 100,00 e R$
299,99 recebem 10% de desconto; compras entre R$ 300,00 e R$ 499,99 recebem
15% de desconto; compras acima de R$ 500,00 recebem 20% de desconto. Exiba o
valor original, o desconto aplicado e o valor final a pagar.*/
/*const prompt = require('prompt-sync')();

let valorCompra = Number(prompt('Digite o valor total da compra: R$ '));
let desconto = 0;

if (valorCompra < 100) {
    desconto = 0;
} else if (valorCompra >= 100 && valorCompra < 300) {
    desconto = 0.10;
} else if (valorCompra >= 300 && valorCompra < 500) {
    desconto = 0.15;
} else {
    desconto = 0.20;
}
let valorDesconto = valorCompra * desconto;
let valorFinal = valorCompra - valorDesconto;

console.log(`Valor original: R$ ${valorCompra.toFixed(2)}`);
console.log(`Desconto aplicado: R$ ${valorDesconto.toFixed(2)}`);
console.log(`Valor final a pagar: R$ ${valorFinal.toFixed(2)}`);*/

/*6. Crie um programa de caixa eletrônico simplificado. O usuário informa o valor que
deseja sacar (múltiplo de 10). O programa deve calcular e exibir a menor
quantidade possível de cédulas de R$ 100, R$ 50, R$ 20 e R$ 10 necessárias para
compor o saque.*/
/*const prompt = require('prompt-sync')();

let valorSaque = Number(prompt('Digite o valor que deseja sacar (múltiplo de 10): '));

if (valorSaque % 10 !== 0) {
    console.log('Valor inválido. Digite um valor múltiplo de 10.');
} else {

    let restante = valorSaque;

    let cedulas100 = Math.floor(restante / 100);
    restante = restante % 100;

    let cedulas50 = Math.floor(restante / 50);
    restante = restante % 50;

    let cedulas20 = Math.floor(restante / 20);
    restante = restante % 20;

    let cedulas10 = Math.floor(restante / 10);

    console.log(`Cédulas de R$ 100: ${cedulas100}`);
    console.log(`Cédulas de R$ 50: ${cedulas50}`);
    console.log(`Cédulas de R$ 20: ${cedulas20}`);
    console.log(`Cédulas de R$ 10: ${cedulas10}`);
}*/


/*7. Faça um programa que funcione como uma calculadora básica. Leia dois
números e uma operação desejada (+, -, *, /). Usando switch case, realize a
operação correspondente e exiba o resultado. Trate o caso de divisão por zero e
de operação inválida.*/
 
/*const prompt = require('prompt-sync')();

let num1 = Number(prompt('Digite o primeiro número: '));
let num2 = Number(prompt('Digite o segundo número: '));
let operacao = prompt('Digite a operação desejada (+, -, *, /): ');

let resultado;

switch (operacao) {
    case '+':
        resultado = num1 + num2;
        break;
    case '-':
        resultado = num1 - num2;
        break;
    case '*':
        resultado = num1 * num2;
        break;
    case '/':
        if (num2 === 0) {
            console.log('Erro: Divisão por zero não é permitida.');
        } else {
            resultado = num1 / num2;
        }
        break;
    default:
        console.log('Operação inválida.');
}

console.log(`Resultado: ${resultado}`);*/

/*8. Uma pizzaria cobra por tamanho e tipo de borda. Faça um programa que leia o
tamanho da pizza (P, M ou G) e o tipo de borda (tradicional ou recheada) usando

switch case. Os preços base são: P = R$ 25,00, M = R$ 35,00, G = R$ 45,00. A borda
recheada acrescenta R$ 8,00 em qualquer tamanho. Exiba o valor total do pedido.*/

/*const prompt = require('prompt-sync')();

let tamanhoPizza = prompt('Digite o tamanho da pizza (P, M ou G): ');
let tipoBorda = prompt('Digite o tipo de borda (tradicional ou recheada): ');

let precoBase = 0;
let precoBorda = 0;

switch (tamanhoPizza) {
    case 'P':
        precoBase = 25.00;
        break;
    case 'M':
        precoBase = 35.00;
        break;
    case 'G':
        precoBase = 45.00;
        break;
    default:
        console.log('Tamanho inválido.');
        break;
}

if (tipoBorda === 'recheada') {
    precoBorda = 8.00;
} else if (tipoBorda !== 'tradicional') {
    console.log('Tipo de borda inválido.');
}

let valorTotal = precoBase + precoBorda;

console.log(`Valor total do pedido: R$ ${valorTotal.toFixed(2)}`);*/

/*9. Crie um programa que leia o número do mês (1 a 12) e, usando switch case, exiba
o nome do mês correspondente e quantos dias ele possui. Para fevereiro,
pergunte ao usuário se o ano é bissexto e ajuste a quantidade de dias para 29
caso seja.*/

/*const prompt = require('prompt-sync')();

let numeroMes = Number(prompt('Digite o número do mês (1 a 12): '));
let nomeMes = '';
let diasMes = 0;
switch (numeroMes) {
    case 1:
        nomeMes = 'Janeiro';
        diasMes = 31;
        break;
    case 2:
        nomeMes = 'Fevereiro';
        let anoBissexto = prompt('O ano é bissexto? (s/n): ');
        if (anoBissexto.toLowerCase() === 's') {
            diasMes = 29;
        } else {
            diasMes = 28;
        }
        break;
    case 3:
        nomeMes = 'Março';
        diasMes = 31;
        break;
    case 4:
        nomeMes = 'Abril';
        diasMes = 30;
        break;
    case 5:
        nomeMes = 'Maio';
        diasMes = 31;
        break;
    case 6:
        nomeMes = 'Junho';
        diasMes = 30;
        break;
    case 7:
        nomeMes = 'Julho';
        diasMes = 31;
        break;
    case 8:
        nomeMes = 'Agosto';
        diasMes = 31;
        break;
    case 9:
        nomeMes = 'Setembro';
        diasMes = 30;
        break;
    case 10:
        nomeMes = 'Outubro';
        diasMes = 31;
        break;
    case 11:
        nomeMes = 'Novembro';
        diasMes = 30;
        break;
    case 12:
        nomeMes = 'Dezembro';
        diasMes = 31;
        break;
    default:
        console.log('Número de mês inválido.');
}

console.log(`Mês: ${nomeMes}`);
console.log(`Dias: ${diasMes}`);*/

/*10. Um estacionamento cobra por faixas de tempo. Faça um programa que leia
quantas horas um veículo ficou estacionado e, usando switch case com
intervalos, calcule o valor a pagar conforme a tabela: 1a hora = R$ 8,00; 2a hora =
R$ 6,00; 3a hora = R$ 4,00; acima de 3 horas = R$ 4,00 pelas primeiras 3 horas mais
R$ 2,00 por hora adicional.*/

const prompt = require('prompt-sync')();

let horasEstacionado = Number(prompt('Digite quantas horas o veículo ficou estacionado: '));
let valorPagar = 0;

switch (true) {
    case (horasEstacionado <= 1):
        valorPagar = 8.00; 
        break;
    case (horasEstacionado <= 2):
        valorPagar = 8.00 + 6.00; 
        break;
    case (horasEstacionado <= 3):
        valorPagar = 8.00 + 6.00 + 4.00; 
        break;
    default:
        valorPagar = 8.00 + 6.00 + 4.00 + ((horasEstacionado - 3) * 2.00); 
        break;
}

console.log(`Valor a pagar: R$ ${valorPagar.toFixed(2)}`);
