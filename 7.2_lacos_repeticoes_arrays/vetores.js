const read = require("readline-sync")

let vetor_indices_impar = []
let vetor_par = []
let vetor = []
let soma = 0, media = 0

for (let i = 0; i < 10; i++) {
    vetor[i] = read.questionInt("Digite um numero inteiro :")
    soma += vetor[i]

    if (i % 2 != 0) {
        vetor_indices_impar.push(vetor[i])
    }
    if (vetor[i] % 2 == 0) {
        vetor_par.push(vetor[i])
    }

}

media = soma / vetor.length

console.log("\nElementos nos índices ímpares: \n" + vetor_indices_impar.join(" "))
console.log("Elementos pares: \n" + vetor_par.join(" "))
console.log("Soma: \n" + soma)
console.log("Media \n" + media + 0.0)