const read = require('readline-sync');
let numero, numeros_impares
let numeros_pares = 0

for(let i = 0; i < 10; i++) {
    numero = read.questionInt("Digite o " + (i+1) + " numero: \n");
    if (numero % 2 == 0) {
        numeros_pares++
    }
}
numeros_impares = 10 - numeros_pares

console.log("Total de numeros pares " + numeros_pares + "\nTotal de numeros impares: " + numeros_impares);

