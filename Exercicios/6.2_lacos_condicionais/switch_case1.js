const read = require("readline-sync");

let numero1, numero2, operacao

numero1 = read.questionFloat("Digite o primeiro numero: ")
numero2 = read.questionFloat("Digite o segundo numero: ")
operacao = read.questionInt("Digite o numero da operação desejada: \n(1) Soma\n(2) Subtracao\n(3) Multiplicacao\n(4) Divisao\n")

switch (operacao) {
    case 1:
        console.log(numero1, " + ", numero2, " = ", numero1 + numero2);
        break;
    case 2:
        console.log(numero1, " - ", numero2, " = ", numero1 - numero2);
        break;
    case 3:
        console.log(numero1, " * ", numero2, " = ", numero1 * numero2);
        break;
    case 4:
        console.log(numero1, " / ", numero2, " = ", numero1 / numero2);
        break;
    default:
        console.log("Operação Invalida!")
}
