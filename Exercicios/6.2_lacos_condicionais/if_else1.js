 const read = require("readline-sync");

 let nome, idade, fez_doacao, fez_doacao_bool, apto

 nome = read.question("Digite o nome do doador: ");

 idade = read.questionInt("Digite a idade do doador: ");

 fez_doacao = read.question("O doador já fez doação antes? (s/n): ");

 fez_doacao_bool = fez_doacao.toLocaleLowerCase() === "s";

 if (idade >= 18 && idade <= 59) {
    apto = "está apto(a)"
 }  else if (idade >= 60 && idade <= 69 && fez_doacao_bool == true) {
    apto = "está apto(a)"
 } else {
    apto = "não está apto(a)"
 }

 console.log(nome + " " + apto + " para doar sangue.")