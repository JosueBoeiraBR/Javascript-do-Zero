/**
 * Exercício com vetores (Cadastro e análise de notas)
Programa que solicite as notas de 5 alunos e armazene todas em um vetor.
Depois de armazenar as notas, o programa deverá apresentar:
1. Todas as notas cadastradas.
2. A média geral da turma.
3. A maior nota.
4. A menor nota.
5. Quantos alunos foram aprovados.
6. Quantos alunos foram reprovados.
 */

const leia = require('readline-sync');

notas = [];
let somaNotas = 0, media = 0, maiorNota = 0, menorNota = 0, alunosAprovados = 0, alunosReprovados = 0;

console.log("SISTEMA DE NOTAS");

for(let i=0; i<5; i++){
    
    do{
        notas[i] = leia.questionFloat("\nInsire sua nota: ");
        if(notas[i]<0 || notas[i]>10){
            console.log("VALOR INVÁLIDO");
        }
    } while(notas[i]<0 || notas[i]>10);

    somaNotas+=notas[i];

    if(notas[i]>=7){
        console.log("\nVOCÊ FOI APROVADO");
        alunosAprovados++;
    } else{
        console.log("\nVOCÊ FOI REPROVADO");
        alunosReprovados++;
    }

    if(i===0){
        menorNota=notas[i];
        maiorNota=notas[i];
    } else if(notas[i]<menorNota){
            menorNota=notas[i];
    } else if(notas[i]>maiorNota){
            maiorNota=notas[i];
    }
}

media = somaNotas/5;

console.log();
console.log(notas);
console.log(`A MEDIA GERAL DA TURMA FOI: ${media}`);
console.log(`A MAIOR NOTA FOI: ${maiorNota}`);
console.log(`A MENOR NOTA FOI: ${menorNota}`);
console.log(`APROVADOS: ${alunosAprovados}`);
console.log(`REPROVADOS: ${alunosReprovados}`);