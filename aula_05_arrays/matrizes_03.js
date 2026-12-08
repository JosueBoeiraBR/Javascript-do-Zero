/**
 * Exercício com matrizes
 * Percorrer a matriz usando dois for.
Encontrar o personagem (🧍).
Quando encontrá-lo, mostrar sua posição atual.
Não precisa movimentá-lo ainda.
 */

let mapa = [
    ["🟩", "🟩", "🟩"],
    ["🟩", "🧍", "🟩"],
    ["🟩", "🟩", "🟩"]
];

for(let i=0; i<mapa.length; i++){
    for(let j=0; j<mapa[i].length; j++){
        if(mapa[i][j]==="🧍"){
            console.log(`PERSONAGEM ACHADO NA LINHA ${i} E NA COLUNA ${j}`)
        }
    }
}

console.table(mapa)
mapa[1][2]="🧍";
mapa[1][1]="🟩";

for(let i=0; i<mapa.length; i++){
    for(let j=0; j<mapa[i].length; j++){
        if(mapa[i][j]==="🧍"){
            console.log(`\nPERSONAGEM ACHADO NA LINHA ${i} E NA COLUNA ${j}`)
        }
    }
}

console.table(mapa)