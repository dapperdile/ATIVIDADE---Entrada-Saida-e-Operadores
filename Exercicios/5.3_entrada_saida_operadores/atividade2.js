const read = require("readline-sync")

let numeros = read.question("Digite as quatro notas separadas por espaço: \n");

let [nota1, nota2, nota3, nota4] = numeros.split(" ").map(Number);

let media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log("Média final: " + media)