/**
 * Exercício com matrizes
Exercício: Explorador da floresta
1. Criar o mapa
Crie uma matriz de 4 linhas por 4 colunas.
Utilize:
- 🟩 Grama
- 🌳 Árvore
- 🧍 Personagem
O personagem começa na posição [0][0].
Coloque árvores nestas posições:
- [0][2]
- [1][2]
- [2][0]
- [2][3]
- [3][1]
2. Movimentação
O jogador poderá utilizar:
Tecla	Movimento
W	Cima
S	Baixo
A	Esquerda
D	Direita
0	Sair
O personagem deverá continuar se movimentando até o jogador decidir sair.
3. Regras de movimentação
- O personagem não pode sair do mapa.
- O personagem não pode atravessar árvores.
- Se tentar entrar em uma árvore, mostre CAMINHO BLOQUEADO!.
- Se tentar sair do mapa, mostre MOVIMENTO INVÁLIDO!.
- Quando andar corretamente, a posição anterior deverá virar grama.
4. Contador de movimentos
Crie uma variável para contar quantos movimentos válidos o personagem realizou.
- Começa em zero.
- Cada movimento válido soma 1.
- Movimentos inválidos não contam.
- Ao sair, mostre quantos movimentos foram realizados.
5. Encerramento
Quando o jogador digitar 0:
- Encerre o loop.
- Mostre VOCÊ SAIU DA FLORESTA!.
- Mostre a quantidade total de movimentos.
 */

const leia = require('readline-sync');

let mapa = [["🧍", "🟩", "🌳", "🟩"],
["🟩", "🟩", "🌳", "🟩"],
["🌳", "🟩", "🟩", "🌳"],
["🟩", "🌳", "🟩", "🟩"]];

const arvore = "🌳";
let qtdMovimentos = 0;
let linhaPersonagem = 0;
let colunaPersonagem = 0;
let novaLinha = linhaPersonagem;
let novaColuna = colunaPersonagem;

while(true){

    console.table(mapa);

    console.log("JOGO DE EXPLORAÇÃO");
    console.log("\n    W");
    process.stdout.write("A");
    process.stdout.write("   S");
    process.stdout.write("   D");
    let movimento = leia.question();

    switch(movimento){
        case "w":
            if(linhaPersonagem>0 && mapa[linhaPersonagem-1][colunaPersonagem]===arvore){
                console.log("\nCAMINHO BLOQUEADO");
                break;
            }
            if(linhaPersonagem>0 && mapa[novaLinha][novaColuna]!==arvore){ 
                mapa[linhaPersonagem][colunaPersonagem]="🟩";
                linhaPersonagem--;
                mapa[linhaPersonagem][colunaPersonagem]="🧍";
            }else{
                console.log("\nMOVIMENTO INVÁLIDO");
            }
        break;
        case "s":
            if(linhaPersonagem<mapa[linhaPersonagem].length-1 && mapa[linhaPersonagem+1][colunaPersonagem]===arvore){
                console.log("\nCAMINHO BLOQUEADO");
                break;
            }
            if(linhaPersonagem<mapa[linhaPersonagem].length-1){
                mapa[linhaPersonagem][colunaPersonagem]="🟩";
                linhaPersonagem++;
                mapa[linhaPersonagem][colunaPersonagem]="🧍";
            } else{
                console.log("\nMOVIMENTO INVÁLIDO");
            }
        break;
        case "a":
            if(colunaPersonagem>0 && mapa[linhaPersonagem][colunaPersonagem-1]===arvore){
                console.log("\nCAMINHO BLOQUEADO");
                break;
            }
            if(colunaPersonagem>0){
                mapa[linhaPersonagem][colunaPersonagem]="🟩";
                colunaPersonagem--;
                mapa[linhaPersonagem][colunaPersonagem]="🧍";
            } else{
                console.log("\nMOVIMENTO INVÁLIDO");
            }
        break;
        case "d":
            if(linhaPersonagem<mapa.length-1 && mapa[linhaPersonagem][colunaPersonagem+1]===arvore){
                console.log("\nCAMINHO BLOQUEADO");
                break;
            }
            if(colunaPersonagem<mapa.length-1){
                mapa[linhaPersonagem][colunaPersonagem]="🟩";
                colunaPersonagem++;
                mapa[linhaPersonagem][colunaPersonagem]="🧍";
            } else{
                console.log("\nMOVIMENTO INVÁLIDO");
            }
        break;
        default:
            console.log("\nTECLA INVÁLIDA");
    }


}