// 1. Importa o React para habilitar o uso de JSX
import React from "react";

// 2. Importa o componente auxiliar `If` que faz a renderização condicional
import If, { Else } from "./If";

// 3. Cria e exporta o componente `UsuarioInfo`
export default props => {
    // Garante que `usuario` seja no mínimo um objeto vazio `{}` caso `props.usuario` não seja passado
    // (isso evita erro ao tentar acessar `usuario.nome` de um valor `undefined`)
    const usuario = props.usuario || {};

    return (
        <div>
            {/* Renderiza esta mensagem SE `usuario` existir E `usuario.nome` for verdadeiro (não vazio/undefined) */}
            {/*
            <If test={usuario && usuario.nome}>
                Seja bem-vindo <strong>{usuario.nome}</strong>!
            </If>
            */}
            {/* Renderiza esta mensagem no caso contrário (negação): SE `!usuario` OU `!usuario.nome`.
                Atenção: o nome do componente é `If` (com 'f' minúsculo), pois JSX diferencia maiúsculas de minúsculas. */}
            {/*
            <If test={!usuario || !usuario.nome}>
                Seja bem-vindo <strong>Amigão!</strong>
            </If>
            */}
            <If test={usuario && usuario.nome}>
                Seja bem-vindo <strong>{usuario.nome}</strong>!
                <Else>
                    Seja bem-vindo <strong>Amigão!</strong>
                </Else>
            </If>
        </div>
    );
};
