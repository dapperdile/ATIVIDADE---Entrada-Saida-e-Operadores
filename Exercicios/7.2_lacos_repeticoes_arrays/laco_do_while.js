const read = require("readline-sync")

let media, numero
let total_multiplo_3 = 0
let cont = 0

do {
    numero = read.questionInt("Digite um numero: \n")
    if (numero != 0 && numero % 3 == 0) {
        total_multiplo_3 += numero
        cont++
    }
} while (numero != 0) 

media = total_multiplo_3 / cont

console.log("A média de todos os números múltiplos de 3 é: " + media)