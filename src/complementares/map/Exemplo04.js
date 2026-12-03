/*
Transformando Arrays de Objetos (Caso Real em APIs e Backends)

Em aplicações com Node.js/Express ou consultas SQL mapeadas para objetos, o 
.map() é comum para projetar campos, calcular valores derivados ou montar DTOs 
sem alterar o objeto original.
*/

const pedidos = [
    { cliente: "Lucas", valor: 120, pago: true },
    { cliente: "Mariana", valor: 80, pago: false },
    { cliente: "Pedro", valor: 200, pago: true },
];

const totalPago = pedidos
    .filter((pedido) => pedido.pago)
    .map((pedido) => pedido.valor)
    .reduce((acumulador, atual) => acumulador + atual, 0);

console.log(totalPago);