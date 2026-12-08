/**
 * Exercício com matrizes
 * Crie o mapa 3x3 com o personagem no centro [1][1].
Utilize readline-sync para perguntar qual direção o jogador deseja seguir.
Se digitar D, mova o personagem para a direita.
Atualize a matriz, deixando grama na posição antiga.
Mostre o mapa atualizado com console.table().
 */

const leia = require('readline-sync');

let mapa = [['🟩','🟩','🟩'],
            ['🟩','🧍','🟩'],
            ['🟩','🟩','🟩']];

console.table(mapa);

for(let i=0; i<mapa.length; i++){
    for(let j=0; j<mapa[i].length; j++){
        if(mapa[i][j]==='🧍'){
            console.log(`O PERSONAGEM ESTÁ NA POSIÇÃO ${i} E ${j}`);
        }
    }
}

console.log("PRESSIONA W PRA MOVER PRA CIMA");
console.log("PRESSIONA S PRA MOVER PRA BAIXO");
console.log("PRESSIONA A PRA MOVER PRA EZQUERDA");
console.log("PRESSIONA D PRA MOVER PRA DIREITA");
let movimento = leia.question("PRESSIONE A TECLA: ");

if(movimento==="d"){
    mapa[1][1]='🟩'
    mapa[1][2]='🧍'
} else if(movimento==="w"){
    mapa[1][1]='🟩'
    mapa[0][1]='🧍'
} else if(movimento==="s"){
    mapa[1][1]='🟩'
    mapa[2][1]='🧍'
} else if(movimento==="a"){
    mapa[1][1]='🟩'
    mapa[1][0]='🧍'
}

console.table(mapa);