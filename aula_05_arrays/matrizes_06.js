/**
 * Exercício com matrizes
 * Crie uma matriz de 5 linhas por 5 colunas.
Utilize os seguintes símbolos:
- 🟩 Grama
- 🧍 Personagem
- 👾 Inimigo
- 💎 Tesouro
O personagem começa na posição [2][2].
Coloque também:
- Um inimigo na posição [0][3].
- Um tesouro na posição [4][4].
2. Sistema de movimentação
O jogador poderá movimentar o personagem usando:
Tecla	Ação
W	Cima
S	Baixo
A	Esquerda
D	Direita
0	Sair
O personagem poderá andar quantas vezes quiser até encerrar o jogo.
3. Limites do mapa
O personagem não poderá sair da matriz.
Se tentar ultrapassar os limites, mostre:
MOVIMENTO INVÁLIDO!
O personagem deverá permanecer na posição atual.
4. Sistema de tesouro
Quando o personagem chegar à posição do tesouro:
- O tesouro deverá desaparecer do mapa.
- Mostrar VOCÊ ENCONTROU UM TESOURO!
- Somar 100 pontos à pontuação do jogador.
5. Sistema de inimigo
Quando o personagem tentar entrar na posição do inimigo:
- Não permita a movimentação.
- Mostre UM INIMIGO ESTÁ BLOQUEANDO O CAMINHO!
- O personagem deverá permanecer onde está.
6. Pontuação
Crie uma variável para armazenar os pontos.
- Pontuação inicial: 0.
- Tesouro encontrado: +100 pontos.
- Mostre a pontuação a cada rodada.
7. Encerramento
Quando o jogador digitar 0:
- Encerre o loop.
- Mostre JOGO ENCERRADO!.
- Mostre a pontuação final.
 */

const leia = require('readline-sync');

let mapa = [["🟩", "🟩", "🟩", "👾", "🟩"],
["🟩", "🟩", "🟩", "🟩", "🟩"],
["🟩", "🟩", "🧍", "🟩", "🟩"],
["🟩", "🟩", "🟩", "🟩", "🟩"],
["🟩", "🟩", "🟩", "🟩", "💎"]];

let pontos = 0;
let linhaPersonagem = 2;
let colunaPersonagem = 2;
let inimigo = mapa[0][3];

while(true){
    console.table(mapa);

    console.log("JOGO DO TESOURO");
    console.log("PRESSIONE W PARA ANDAR PRA CIMA");
    console.log("PRESSIONE S PARA ANDAR PRA BAIXO");
    console.log("PRESSIONE A PARA ANDAR PRA EZQUERDA");
    console.log("PRESSIONE D PARA ANDAR PRA DIREITA");
    console.log("OU PRESSIONE 0 PRA ENCERRAR O JOGO");
    let movimento = leia.question(": ");

    if(movimento==0){
        break;
    }

    if(movimento==="w" && linhaPersonagem>0){
            mapa[linhaPersonagem][colunaPersonagem] = "🟩";
            linhaPersonagem--;
            mapa[linhaPersonagem][colunaPersonagem] = "🧍";
    } else if(movimento==="s" && linhaPersonagem<mapa[linhaPersonagem].length-1){
        mapa[linhaPersonagem][colunaPersonagem] = "🟩";
        linhaPersonagem++;
        mapa[linhaPersonagem][colunaPersonagem] = "🧍";
    } else if(movimento==="a" && colunaPersonagem>0){
        mapa[linhaPersonagem][colunaPersonagem] = "🟩";
        colunaPersonagem--;
        mapa[linhaPersonagem][colunaPersonagem] = "🧍";
    } else if(movimento==="d" && colunaPersonagem<mapa.length-1){
        mapa[linhaPersonagem][colunaPersonagem] = "🟩";
        colunaPersonagem++;
        mapa[linhaPersonagem][colunaPersonagem] = "🧍";
    } else{
        console.log("MOVIMENTO INVÁLIDO");
    }
    
    if(mapa[linhaPersonagem][colunaPersonagem]===mapa[0][3]){
        pontos+=20;
    }
    if(mapa[linhaPersonagem][colunaPersonagem]===mapa[4][4]){
        pontos+=100;
    }

}

console.log(`\nVOCÊ CONSEGUIU ${pontos} PONTOS`);