// 1. Importa o React para habilitar o uso de JSX
import React from "react";

// 2. Cria e exporta o componente funcional `ParOuImpar` usando uma Arrow Function que recebe `props`
// (espera receber a propriedade `numero`, ex.: <ParOuImpar numero={20} />)
export default props => {
    // 3. Verifica se o número recebido em `props.numero` é par:
    // - O operador módulo (`%`) calcula o resto da divisão por 2.
    // - `=== 0` compara estritamente (valor e tipo) se esse resto é zero.
    // - O resultado guardado em `isPar` será um booleano: `true` (par) ou `false` (ímpar).
    const isPar = props.numero % 2 === 0;

    // 4. Retorna o JSX usando renderização condicional com o operador ternário (`condição ? seVerdadeiro : seFalso`)
    return (
        <div>
            {/* Se `isPar` for verdadeiro, renderiza <span>Par</span>; caso contrário, renderiza <span>Ímpar</span> */}
            {isPar ? <span>Par</span> : <span>Ímpar</span>}
        </div>
    );
};
