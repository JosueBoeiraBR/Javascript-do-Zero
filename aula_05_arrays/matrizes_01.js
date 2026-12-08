/**
 * Exercício com matrizes
 * Percorrer o mapa usando dois for.
Mostrar cada posição do mapa no console.
Contar quantos inimigos (👾) existem.
Mostrar a quantidade de inimigos ao final.
 */

const leia = require('readline-sync');

let inimigos = 0;
let mapa = [
    ["🌳", "🌳", "🟩"],
    ["🟩", "🧍", "🟩"],
    ["🟩", "👾", "💎"]
];

for(let i=0; i<mapa.length; i++){
    for(let j=0; j<mapa[i].length; j++){
        console.log(mapa[i][j]);
        if(mapa[i][j]==="👾"){
            console.log("INIMIGO ENCONTRADO");
            inimigos++;
        }
    } 
}
 console.log(`TOTAL DE ${inimigos} INIMIGOS`);