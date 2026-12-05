// 1. Importa o arquivo de estilos CSS exclusivo do componente App (onde estão as regras de `.App .Cards`)
import "./App.css";

// 2. Importa a biblioteca principal do React (necessária para usar JSX)
import React from "react";

// 3. Importa os componentes de layout e de cada módulo do curso:
// Layout: moldura visual de cartão para envolver os exercícios
import Card from "./components/layout/Card";

// Básicos: primeiros componentes, props, fragmentos, números aleatórios e componentes com filhos
import Primeiro from './components/basicos/Primeiro';
import ComParametro from './components/basicos/ComParametro';
import Fragmento from './components/basicos/Fragmento';
import Aleatorio from "./components/basicos/Aleatorio";
import Familia from "./components/basicos/Familia";
import FamiliaMembro from "./components/basicos/FamiliaMembro";

// Repetição: renderização de listas e tabelas a partir de arrays usando `.map()`
import ListaAlunos from './components/repeticao/ListaAlunos';
import TabelaProdutos from "./components/repeticao/TabelaProdutos";

// Condicional: exibição condicional com operador ternário e componente auxiliar `<If>`
import ParOuImpar from "./components/condicional/ParOuImpar";
import UsuarioInfo from "./components/condicional/UsuarioInfo";

// Complementares: exercícios extras praticando `.map()` em React
import Exemplo01 from "./complementares/map/Exemplo01";
import ListaDisciplinas from "./complementares/map/Exemplo05";

// 4. Dados e elementos auxiliares definidos fora do componente:
// Uma expressão JSX (semelhante ao HTML) pode ser armazenada em uma constante ou variável
// e depois utilizada na renderização dentro de outro JSX usando chaves: `{tag}`.
const tag = <h1>Olá React!!!</h1>;

// Array de objetos (disciplinas) que será passado via propriedade (`props`) para o componente `<ListaDisciplinas />`
const disciplinas = [
    { id: 1, nome: "Fundamentos de React", cargaHoraria: 40 },
    { id: 2, nome: "JavaScript Moderno", cargaHoraria: 60 },
    { id: 3, nome: "Node.js e APIs", cargaHoraria: 50 },
    { id: 4, nome: "HTML e CSS", cargaHoraria: 30 },
];

// 5. Cria e exporta o componente principal usando uma Arrow Function (`=>`) anônima:
// - Por usar `export default`, não precisamos dar um nome para a função (quem importar escolhe o nome, ex.: `import App from './App'`).
// - Formas de declarar os parâmetros antes da seta `=>`:
//   * `(props) =>` ou `props =>` (quando tem 1 único parâmetro, os parênteses são opcionais)
//   * `_ =>` (convenção quando existe 1 parâmetro, mas não vamos utilizá-lo)
//   * `() =>` (quando não declaramos nenhum parâmetro)
// - Retorno Implícito: Ao remover o bloco de chaves `{}` após a seta `=>` e abrir direto parênteses `(`,
//   tudo o que está dentro de `(...)` é retornado AUTOMATICAMENTE, sem precisar escrever a palavra `return`!
export default () => (
    // No JSX, usamos `className` em vez de `class` para definir classes CSS, pois `class` é uma palavra reservada do JavaScript.
    <div className="App">
        <h1>Fundamentos React</h1>

        {/* Container `.Cards` que usa Flexbox (definido no App.css) para organizar todos os cartões lado a lado.
            Ao abrir e fechar `<Card> ... </Card>`, tudo o que colocamos DENTRO dele é passado automaticamente
            para o componente Card através da propriedade especial `props.children`.
            A propriedade `color` é opcional (aceita hex `#080`, `rgba(...)`, etc.); quando omitida, usa a cor padrão do `Card.jsx`. */}
        <div className="Cards">

            <Card titulo="Complementar - Map Exemplo 05 (Disciplinas)" color="#E67E22">
                {/* Passa o array `disciplinas` (definido acima) via prop para `<ListaDisciplinas />` renderizar com `.map()` */}
                <ListaDisciplinas disciplinas={disciplinas} />
            </Card>

            <Card titulo="Complementar - Map Exemplo 01" color="#8E44AD">
                {/* Exercício complementar que formata um array de preços com `.map()` sem alterar o array original */}
                <Exemplo01 />
            </Card>

            <Card titulo="#09 - Renderização Condicional" color="rgba(34,222,97,1)">
                {/* Renderização condicional via operador ternário: verifica se o número passado (20) é Par ou Ímpar */}
                <ParOuImpar numero={20}></ParOuImpar>

                {/* Renderização condicional via componente `<If>`: exibe saudação personalizada se `usuario.nome` existir.
                    Nota sobre as chaves duplas `{{ nome: "Leonardo" }}`:
                    - As chaves externas `{ ... }` indicam uma expressão JavaScript dentro do JSX.
                    - As chaves internas `{ nome: "Leonardo" }` criam um objeto literal JavaScript passado na prop `usuario`. */}
                <UsuarioInfo usuario={{ nome: "Leonardo" }}></UsuarioInfo>
            </Card>

            <Card titulo="#08 - Lista de Produtos" color="rgba(56,155,131,1)">
                {/* Renderiza uma tabela HTML (`<table>`) dinâmica a partir de `src/data/produtos.js` com efeito zebrado e preços formatados */}
                <TabelaProdutos></TabelaProdutos>
            </Card>

            <Card titulo="#07 - Lista de Alunos" color="rgba(26,111,232,1)">
                {/* Renderiza uma lista (`<ul>`/`<li>`) dinâmica a partir de `src/data/alunos.js` usando `.map()` */}
                <ListaAlunos></ListaAlunos>
            </Card>

            <Card titulo="#06 - Componente com filhos" color="rgba(21, 116, 224, 1)">
                {/* Passamos `sobrenome="Tavares da Conceição"` apenas uma vez no componente pai `<Familia>`.
                    Os componentes `<FamiliaMembro>` colocados aqui dentro vão para `props.children` de `Familia`,
                    que usa `React.Children.map` + `cloneElement` para injetar o `sobrenome` em todos os filhos automaticamente! */}
                <Familia sobrenome="Tavares da Conceição">
                    <FamiliaMembro nome="Leonardo" />
                    <FamiliaMembro nome="Oliver" />
                    <FamiliaMembro nome="Lúcia" />
                </Familia>
            </Card>

            <Card titulo="#05 - Desafio Aleatório" color="#080">
                {/* Passamos os parâmetros `min` e `max` via props para definir o intervalo do sorteio */}
                <Aleatorio min={1} max={60} />
            </Card>

            <Card titulo="#04 - Fragmento">
                {/* Renderiza o componente `<Fragmento />`. No HTML final (dentro de `.Content` do Card),
                    o `<h2>` e o `<h4>` dele serão inseridos diretamente, sem nenhuma `<div>` intermediária envolvendo eles. */}
                <Fragmento />
            </Card>

            <Card titulo="#03 - Com Parâmetros">
                {/* Reutilizamos o mesmo componente `<ComParametro />` passando valores diferentes via propriedades (props).
                    Nota: Textos podem ir entre aspas ("João"), mas números e expressões JS vão entre chaves ({8.3}). */}
                <ComParametro titulo="Aprendendo React" aluno="João" nota={8.3} />
                <ComParametro titulo="Aprendendo React" aluno="Maria" nota={9.3} />
            </Card>

            <Card titulo="#02 - Primeiro Componente">
                {/* Renderiza o nosso primeiro componente funcional básico */}
                <Primeiro />
            </Card>

            <Card titulo="#01 - Criação de Tag">
                {/* Interpola a constante `tag` definida acima usando chaves `{}` */}
                {tag}
            </Card>
        </div>
    </div>
);



