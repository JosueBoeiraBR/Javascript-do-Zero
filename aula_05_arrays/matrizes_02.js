/**
 * Exercício com matrizes
 * Percorra a matriz.
Quando encontrar o personagem (🧍), mostre sua linha e coluna.
Quando encontrar o inimigo (👾), mostre sua linha e coluna.
Não precisa contar nada desta vez.
 */

let mapa = [["🌳", "🌳", "🟩"],
    ["🟩", "🧍", "🟩"],
    ["🟩", "👾", "💎"]];

for(let i=0; i<mapa.length; i++){
    for(let j=0; j<mapa[i].length; j++){
        if(mapa[i][j]==="🧍"){
            console.log(`PERSONAGEM ACHADO NO LUGAR NA LINHA ${i} E NA COLUNA ${j}`);
        } else if(mapa[i][j]==="👾"){
            console.log(`INIMIGO ACHADO NO LUGAR NA LINHA ${i} E NA COLUNA ${j}`);
        }
    }
}