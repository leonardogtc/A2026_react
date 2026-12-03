// Componente funcional de renderização condicional:
// Se a propriedade `props.test` for verdadeira (truthy), retorna e exibe o conteúdo filho (`props.children`).
// Caso contrário, retorna `false` (no React, retornar `false`, `null` ou `undefined` faz com que nada seja renderizado na tela).
export default props => {
    if (props.test) {
        return props.children;
    } else {
        return false;
    }
};
