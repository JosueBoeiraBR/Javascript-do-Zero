/**
 * Exercício com matrizes
 * Crie o mapa 3×3 com o personagem no centro.
Crie as variáveis linha e coluna, ambas começando em 1.
Crie um while(true).
Dentro dele, pergunte ao jogador qual direção deseja seguir.
Se digitar 0, encerre o jogo com break.
 */

const leia = require('readline-sync');

let mapa = [
    ['🟩', '🟩', '🟩'],
    ['🟩', '🧍', '🟩'],
    ['🟩', '🟩', '🟩']
];

// Posição inicial do personagem
let linha = 1;
let coluna = 1;

console.log("=== JOGO INICIADO ===");

while (true) {

    console.table(mapa);

    console.log("\nW - Cima");
    console.log("S - Baixo");
    console.log("A - Esquerda");
    console.log("D - Direita");
    console.log("0 - Sair");

    let movimento = leia.question("Qual movimento deseja fazer? ").toLowerCase();

    if (movimento === "0") {
        console.log("JOGO ENCERRADO!");
        break;
    }

    // Verifica a direção escolhida
    switch (movimento) {

        case "w":
            if (linha > 0) {
                mapa[linha][coluna] = '🟩';
                linha--;
                mapa[linha][coluna] = '🧍';
            } else {
                console.log("MOVIMENTO INVÁLIDO!");
            }
            break;

        case "s":
            if (linha < mapa.length - 1) {
                mapa[linha][coluna] = '🟩';
                linha++;
                mapa[linha][coluna] = '🧍';
            } else {
                console.log("MOVIMENTO INVÁLIDO!");
            }
            break;

        case "a":
            if (coluna > 0) {
                mapa[linha][coluna] = '🟩';
                coluna--;
                mapa[linha][coluna] = '🧍';
            } else {
                console.log("MOVIMENTO INVÁLIDO!");
            }
            break;

        case "d":
            if (coluna < mapa[linha].length - 1) {
                mapa[linha][coluna] = '🟩';
                coluna++;
                mapa[linha][coluna] = '🧍';
            } else {
                console.log("MOVIMENTO INVÁLIDO!");
            }
            break;

        default:
            console.log("COMANDO INVÁLIDO!");
    }
}
