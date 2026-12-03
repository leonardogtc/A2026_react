// 1. Importa o arquivo de estilos CSS exclusivo do componente TabelaProdutos
import './TabelaProdutos.css';

// 2. Importa o React para habilitar o uso de JSX
import React from "react";

// 3. Importa o array de dados dos produtos (`id`, `nome` e `preco`) localizado em `src/data/produtos.js`
// (os `../../` sobem dois níveis de diretório: de `repeticao` -> `components` -> `src`)
import produtos from '../../data/produtos';

// 4. Cria e exporta o componente funcional `TabelaProdutos` usando uma Arrow Function que recebe `props`
export default props => {

    // 5. Função auxiliar que transforma cada objeto do array `produtos` em uma linha `<tr>` da tabela usando `.map()`.
    // O `.map()` recebe dois parâmetros na callback:
    // - `produto`: o item atual do array
    // - `i`: o índice (posição numérica) desse item no array, começando em 0 (0, 1, 2, 3...)
    function getLinhas() {
        return produtos.map((produto, i) => {
            // Formata o número no padrão brasileiro ('pt-BR'):
            // - Ponto (.) como separador de milhares (ex.: 5.679)
            // - Vírgula (,) como separador decimal com exatamente 2 casas (ex.: ,99)
            // Dica: se quiser incluir "R$" automaticamente, basta adicionar `style: 'currency', currency: 'BRL'` no objeto abaixo.
            const precoFormatado = produto.preco.toLocaleString('pt-BR', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            });

            return (
                // - `className={i % 2 == 0 ? 'Par' : 'Impar'}`: usa o operador módulo (`%`, resto da divisão) com o operador ternário
                //   para estilização condicional ("efeito zebrado"). Se o índice `i` for par (resto da divisão por 2 igual a 0),
                //   aplica a classe CSS `'Par'`; se for ímpar, aplica a classe CSS `'Impar'` (ambas definidas no TabelaProdutos.css).
                // - `key={produto.id}`: identificador único obrigatório no React ao renderizar listas para controlar atualizações.
                <tr className={i % 2 === 0 ? 'Par' : 'Impar'} key={produto.id}>
                    <td>{produto.id}</td>
                    <td>{produto.nome}</td>
                    {/* Aplica `className="preco"` para alinhar os preços à direita conforme definido no TabelaProdutos.css */}
                    <td className="preco">{precoFormatado}</td>
                </tr>
            );
        });
    }

    return (
        <div className="TabelaProdutos">
            Tabela de Produtos
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th className="preco">Preço</th>
                    </tr>
                </thead>
                <tbody>
                    {getLinhas()}
                </tbody>
            </table>
        </div>
    );
};

