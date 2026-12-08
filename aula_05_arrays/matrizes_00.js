/**
 * Exercício com matrizes
 */

const leia = require('readline-sync');

let inventario = [
    ["Espada", "Escudo"],
    ["Poção", "Arco"],
    ["Elmo", "Botas"]
];

for(let i=0; i<inventario.length; i++){
    for(let j=0; j<inventario[i].length; j++){
        console.log(inventario[i][j]);
    }
}
