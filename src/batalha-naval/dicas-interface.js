// Regras e apresentação das dicas geográficas da partida.

export function obterRegioesCentrais(navio, obterRegiaoDaCelula) {
    const casasOrdenadas = [...navio.casas].sort((a, b) =>
        navio.orientacao === 'horizontal'
            ? a.coluna - b.coluna
            : a.linha - b.linha
    );

    const meio = (casasOrdenadas.length - 1) / 2;
    const indicesCentrais = Number.isInteger(meio)
        ? [meio]
        : [Math.floor(meio), Math.ceil(meio)];

    const regioesEncontradas = indicesCentrais.map((indice) => {
        const casa = casasOrdenadas[indice];
        return obterRegiaoDaCelula(casa.linha, casa.coluna);
    });

    return [
        ...new Map(
            regioesEncontradas
                .filter(Boolean)
                .map((regiao) => [regiao.id, regiao])
        ).values()
    ];
}

export function atualizarDica({
    filaDicas,
    indiceDicaAtual,
    frota,
    navioFoiAfundado,
    elementos
}) {
    let dicaAtual = filaDicas[indiceDicaAtual];

    while (dicaAtual) {
        const navio = frota.find(
            (embarcacao) => embarcacao.id === dicaAtual.navioId
        );

        if (!navio || !navioFoiAfundado(navio)) {
            break;
        }

        indiceDicaAtual++;
        dicaAtual = filaDicas[indiceDicaAtual];
    }

    const { categoria, progresso, titulo, descricao, orientacao, painel } = elementos;

    if (!dicaAtual) {
        categoria.textContent = 'CONCLUÍDO';
        progresso.textContent = `${filaDicas.length} de ${filaDicas.length}`;
        titulo.textContent = 'Todas as embarcações encontradas!';
        descricao.textContent = 'Todas as regiões geográficas foram exploradas.';
        orientacao.textContent = 'Parabéns pela missão!';
        painel.classList.add('dica-concluida');
        return indiceDicaAtual;
    }

    const regioes = dicaAtual.regioes;

    if (regioes.length === 0) {
        titulo.textContent = 'Região não identificada';
        descricao.textContent = 'Não foi possível identificar a região central desta embarcação.';
        orientacao.textContent = 'Informe esse problema para o responsável pela atividade.';
        return indiceDicaAtual;
    }

    const categorias = [...new Set(regioes.map((regiao) => regiao.categoria))];
    categoria.textContent = categorias.join(' / ');
    progresso.textContent = `Dica ${indiceDicaAtual + 1} de ${filaDicas.length}`;

    if (regioes.length === 1) {
        const regiao = regioes[0];
        titulo.textContent = regiao.nome;
        descricao.textContent = regiao.descricao;
        orientacao.textContent = regiao.orientacao;
    } else {
        const nomes = regioes.map((regiao) => regiao.nome);
        titulo.textContent = `Entre ${nomes.join(' e ')}`;
        descricao.textContent = `As células centrais desta embarcação estão em regiões geográficas diferentes: ${nomes.join(' e ')}.`;
        orientacao.textContent = 'Considere as duas regiões indicadas ao procurar a embarcação.';
    }

    painel.classList.remove('dica-concluida');
    return indiceDicaAtual;
}
