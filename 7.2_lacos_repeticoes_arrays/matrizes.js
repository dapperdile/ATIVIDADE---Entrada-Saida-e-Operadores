const read = require("readline-sync");

let notas = [];

let medias = [];

for (let i = 0; i < 10; i++) {
    console.log(`\nParticipante ${i + 1}:`);

    let linha = [];

    for (let j = 0; j < 4; j++) {
        let nota = read.questionFloat(`Digite a nota do ${j + 1}º bimestre: `);
        linha.push(nota);
    }

    notas.push(linha);
}

for (let i = 0; i < 10; i++) {
    let soma = 0;

    for (let j = 0; j < 4; j++) {
        soma += notas[i][j];
    }

    medias.push(soma / 4);
}

console.log("\nMédias dos Participantes:");
for (let i = 0; i < 10; i++) {
    console.log(`Participante ${i + 1}: Média = ${medias[i].toFixed(2)}`);
}
console.log("\nVetor de médias:");
console.log(medias);