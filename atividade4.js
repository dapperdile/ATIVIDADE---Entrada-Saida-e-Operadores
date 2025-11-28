const read = require("readline-sync")

let numeros = read.question("Digite quatro números separados por espaço: \n");

let [n1, n2, n3, n4] = numeros.split(" ").map(Number);

let diferenca_produto = (n1 * n2) - (n3 * n4);

console.log("A diferença dos produtos é: " + diferenca_produto)