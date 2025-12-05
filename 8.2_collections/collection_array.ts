import read = require("readline-sync")

const numberArray: Array<number> = [1, 3, 4, 6, 8, 9, 10, 12, 15, 20]
let numero: number
let encontrado: boolean = false

numero = read.questionInt("Digite o numero que voce deseja encontrar: \n")

for (let i = 0; i < 10; i++) {
    if (numero == numberArray[i]) {
        console.log("O número " + numero + " está localizado na posição: " + i)
        encontrado = true
        break
    }
}
if (!encontrado) {
    console.log("O numero " + numero + " nao foi encontrado.")
}