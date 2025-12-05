import { Stack } from "./Stack"
import read = require("readline-sync")

const stringStack = new Stack<string>()
let opcao



do {
    console.log("#".repeat(30))
    console.log("1 - Adicionar Livro na Pilha\n2 - Listar Todos os Livros\n3 - Retirar Livro da Pilha\n0 - Sair")
    console.log("#".repeat(30))
    opcao = read.questionInt("\nEntre com a opcao desejada: \n")

    switch(opcao) {
        case 1:
            let nome = read.question("Digite o nome do livro: \n")
            stringStack.push(nome)
            console.log("Livro adicionado.\n")
            break
        case 2:
            console.log("Lista de Livros na Pilha: \n")
            stringStack.printStack()
            break
        case 3:
            stringStack.pop()
            stringStack.printStack()
            break
        case 0:
            console.log("Obrigado por utilizar o sistema!")
            break

    }
} while (opcao != 0) {}