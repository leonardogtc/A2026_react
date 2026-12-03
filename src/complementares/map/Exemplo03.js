/*
# Parâmetros do Callback (element, index, array)

A função passada ao .map() aceita até três argumentos:

  1. item (ou element): o elemento atual em processamento.
  2. indice (ou index): a posição numérica atual (0, 1, 2...).
  3. arrayOriginal: o próprio array percorrido. 
*/

const alunos = ["Ana", "Bruno", "Carla"];

const chamada = alunos.map((nome, indice) => 
    `${indice + 1}. ${nome}`
); 

console.log(chamada)