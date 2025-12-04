import { Queue } from "./Queue";
import read = require("readline-sync")

const stringQueue = new Queue<string>()
let opcao



do {
    console.log("#".repeat(30))
    console.log("1 - Adicionar Cliente na fila\n2 - Listar Todos os Clientes\n3 - Retirar Clientes da Fila\n0 - Sair")
    console.log("#".repeat(30))
    opcao = read.questionInt("\nEntre com a opcao desejada: \n")

    switch(opcao) {
        case 1:
            let nome = read.question("Digite o nome do cliente: \n")
            stringQueue.enqueue(nome)
            console.log("Cliente Adicionado.\n")
            break
        case 2:
            console.log("Lista de Clientes na Fila: \n")
            stringQueue.printQueue()
            break
        case 3:
            stringQueue.dequeue()
            stringQueue.printQueue()
            break
        case 0:
            console.log("Obrigado por utilizar o sistema!")
            break

    }
} while (opcao != 0) {}