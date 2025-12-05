const read = require("readline-sync");

let salario_bruto = read.questionFloat("Digite o salário bruto: \n");
let adicional_noturno = read.questionFloat("Digite o adicional noturno: \n");
let horas_extras = read.questionFloat("Digite as horas extras: \n");
let descontos = read.questionFloat("Digite os descontos: \n");

let salario_liquido = salario_bruto + adicional_noturno + (horas_extras * 5) - descontos;

console.log("O salário liquido é: " + salario_liquido);