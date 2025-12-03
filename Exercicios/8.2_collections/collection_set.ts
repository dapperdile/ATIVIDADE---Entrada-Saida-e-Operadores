import read = require("readline-sync")

const numberSet = new Set<number>()
let numero: number

for (let i = 0; i < 10; i++) {
    numero = read.questionInt("Digite 10 valores inteiros não repetidos: \n")
    numberSet.add(numero)
}
for (const n of [...numberSet].sort((a, b) => a - b)) {
    console.log(n);
}
