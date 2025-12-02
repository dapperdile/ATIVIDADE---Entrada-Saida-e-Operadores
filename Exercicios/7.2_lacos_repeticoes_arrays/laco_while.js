const read = require("readline-sync")

let idade, genero, desenvolvedor
let confirmacao = true

let totalBackend = 0
let totalMulheresFrontend = 0
let totalHomensMobile40 = 0
let totalNBFullStack30 = 0
let totalPessoas = 0
let somaIdades = 0

while (confirmacao) {
    idade = read.questionInt("Digite a idade do colaborador: \n");
    genero = read.questionInt("Selecione o genero do colaborador: \n(1)Mulher Cis\n(2) Homem Cis\n(3) Não Binário\n(4) Mulher Trans\n(5) Homem Trans\n(6) Outros\n");
    desenvolvedor = read.questionInt("Selecione o tipo de desenvolvedor: \n(1)Backend\n(2) Frontend\n(3) Mobile\n(4) Fullstack\n");

    totalPessoas++
    somaIdades += idade

    if (desenvolvedor == 1) {
        totalBackend++
    } else if (desenvolvedor === 2 && (genero === 1 || genero === 4)) {
        totalMulheresFrontend++
    } else if (desenvolvedor === 3 && idade > 40 && (genero === 2 || genero === 5)) {
        totalHomensMobile40++
    } else if (desenvolvedor === 4 && genero === 3 && idade < 30) {
        totalNBFullStack30++
    }

    confirmacao = read.keyInYNStrict("Deseja continuar? (s/n): ")
}
console.log("####### RESULTADOS #######");
console.log("Total de pessoas desenvolvedoras Backend: " + totalBackend);
console.log("Total de Mulheres Cis e Trans desenvolvedoras Frontend: " + totalMulheresFrontend);
console.log("Total de Homens Cis e Trans desenvolvedores Mobile maiores de 40 anos: " + totalHomensMobile40);
console.log("Total de Pessoas Não Binárias desenvolvedoras FullStack menores de 30 anos: " + totalNBFullStack30);
console.log("O número total de pessoas que responderam à pesquisa: " + totalPessoas);

let media = somaIdades / totalPessoas
console.log("A média de idade das pessoas que responderam à pesquisa: " + media);
