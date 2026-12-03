// 1. Importa o React para habilitar o uso de JSX (no Create React App, arquivos `.js` também aceitam JSX)
import React from "react";

// 2. Cria e exporta o componente funcional `Exemplo01`
export default function Exemplo01() {
    // Array original com números puros (sem formatação)
    const precosReais = [10, 25.5, 40, 100];

    // 3. Usa `.map()` para criar um NOVO array com os preços formatados como texto (string),
    // sem alterar o array original `precosReais` (conceito de imutabilidade).
    const precosFormatados = precosReais.map((valor) => {
        return `R$ ${valor.toFixed(2).replace('.', ',')}`;
    });

    // 4. Usa `.map()` novamente para transformar cada item do array `precosFormatados`
    // em um elemento JSX `<li>` que será exibido na tela.
    // O segundo parâmetro `indice` é usado na propriedade `key` para identificar cada item da lista.
    const listaPrecosJSX = precosFormatados.map((preco, indice) => {
        return <li key={indice}>{preco}</li>;
    });

    // 5. Retorna o JSX exibindo na página o resultado que antes só aparecia no `console.log`
    return (
        <div>
            <h3>Preços Originais (array intacto)</h3>
            {/* `.join(" | ")` junta os números do array em um texto separado por " | " para facilitar a leitura */}
            <p>{precosReais.join(" | ")}</p>

            <h3>Preços Formatados (novo array via .map)</h3>
            {/* Remove os pontinhos padrão da lista (`listStyle: 'none'`) e o recuo lateral (`padding: 0`) */}
            <ul style={{ listStyle: "none", padding: 0 }}>
                {listaPrecosJSX}
            </ul>
        </div>
    );
}
