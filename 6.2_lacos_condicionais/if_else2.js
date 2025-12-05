const read = require("readline-sync");

let frase

console.log("Vertebrado, Invertebrado, Ave, Mamifero, Inseto, Anelideo, Carnivoro, Onivoro, Herbivoro, Hematofago");

frase = read.question("Escreva 3 caracteristicas acima que definem um animal: ");
frase = frase.toLowerCase();

if (frase.includes("invertebrado")) {

    if (frase.includes("inseto")) {
        if (frase.includes("hematofago")) {
            console.log("Pulga");
        } else {
            console.log("Lagarta");
        }
    }

    else if (frase.includes("anelideo")) {
        if (frase.includes("hematofago")) {
            console.log("Sanguessuga");
        } else {
            console.log("Minhoca");
        }
    }

} else if (frase.includes("vertebrado")) {

    if (frase.includes("ave")) {
        if (frase.includes("carnivoro")) {
            console.log("Águia");
        } else {
            console.log("Pombo");
        }
    }

    else if (frase.includes("mamifero")) {
        if (frase.includes("onivoro")) {
            console.log("Homem");
        } else {
            console.log("Vaca");
        }
    }
} else {
    console.log("Verifique se digitou corretamente 3 características.");
}