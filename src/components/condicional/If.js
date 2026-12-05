// Nota: Este arquivo NÃO precisa importar o React (e usa extensão `.js` em vez de `.jsx`)
// porque não escrevemos nenhuma tag JSX aqui dentro — é apenas lógica JavaScript pura.

// 1. Exporta um componente funcional para renderização condicional (usado como `<If test={condicao}>...</If>`).
// Ele recebe em `props`:
// - `props.test`: a condição booleana (ou expressão) a ser avaliada.
// - `props.children`: o conteúdo/elementos colocados entre `<If>` e `</If>`.
export default props => {
    // 2. Avalia se a condição passada em `props.test` é verdadeira (truthy)
    if (props.test) {
        // 3. Se for verdadeira, retorna e exibe na tela todo o conteúdo filho (`props.children`)
        return props.children;
    } else {
        // 4. Se for falsa, retorna `false`.
        // No React, retornar `false`, `null` ou `undefined` faz com que nada seja renderizado na tela.
        return false;
    }
};

export const Else = props => props.children