// 1. Importa o React para habilitar o uso de JSX
import React from "react";

// 2. Cria e exporta o componente funcional `ListaDisciplinas`.
// Aqui usamos DESESTRUTURAÇÃO direto nos parâmetros da função: `{ disciplinas = [] }`
// - Extrai `props.disciplinas` automaticamente (sem precisar escrever `props.disciplinas`).
// - O `= []` define um array vazio como valor padrão caso o componente seja chamado sem passar `disciplinas`
//   (isso evita o erro "Cannot read properties of undefined (reading 'map')").
export default function ListaDisciplinas({ disciplinas = [] }) {
    return (
        // Lista não ordenada sem os marcadores (bolinhas) padrão para ficar alinhada dentro do Card
        <ul style={{ listStyle: "none", padding: 0 }}>
            {/* 3. Percorre o array `disciplinas` com `.map()` usando retorno implícito `=> (...)`.
                Para cada `item`, cria um `<li>` com a propriedade obrigatória `key={item.id}`. */}
            {disciplinas.map((item) => (
                <li key={item.id}>
                    <strong>{item.nome}</strong> — {item.cargaHoraria}h
                </li>
            ))}
        </ul>
    );
}
