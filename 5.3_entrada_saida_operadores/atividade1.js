const read = require("readline-sync")

let salario = read.questionFloat("Escreva o salário:\n");
console.log(salario);

let abono = read.questionFloat("Escreva o abono:\n");
console.log(salario);

let novoSalario = salario + abono;

console.log("O novo salário é: " + novoSalario)