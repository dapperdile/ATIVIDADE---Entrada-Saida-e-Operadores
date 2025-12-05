const read = require("readline-sync");

let opcao, valor
let saldo = 1000.00

opcao = read.questionInt("Digite a opcao da operacao bancaria desejada: \n(1) Saldo\n(2) Saque\n(3) Deposito\n")

switch (opcao) {
    case 1:
        console.log("Operacao - Saldo\nSaldo: R$ " + saldo);
        break;

    case 2:
        valor = read.questionFloat("Operacao - Saque\nDigite o valor do saque: \n")
        if (valor <= saldo) {
            saldo = saldo - valor
            console.log("Novo saldo: R$ " + saldo)
        } else {
            console.log("Saldo Insuficiente")
        }
        break;

    case 3:
        valor = read.questionFloat("Operacao - Deposito\nDigite o valor do deposito: \n")
        saldo = saldo + valor
        console.log("Novo saldo: R$ " + saldo)
        break;

    default:
        console.log("Operação Invalida!")
}