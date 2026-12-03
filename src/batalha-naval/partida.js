// Regras e estado da partida da Batalha Naval Geográfica.
import { atualizarDica } from './dicas-interface.js';
import { finalizarPartida } from './resultados.js';
import { obterIndiceCelula } from './configuracao.js';

export function criarControladorPartida({
    estado,
    elementos,
    formatarLatitude,
    formatarLongitude
}) {
    const {
        tabuleiroGeografico,
        coordenadaSelecionada,
        mensagemCoordenadas,
        btnAbrirCoordenadas,
        resultadoNavios,
        resultadoTentativas,
        resultadoAcertos,
        resultadoErros,
        tabuleiroFinal,
        telaPartida,
        telaFim,
        elementosDica
    } = elementos;

    function navioFoiAfundado(navio) {
        const acertos = estado.acertosPorNavio.get(navio.id);
        return acertos.size === navio.tamanho;
    }

    function frotaFoiDestruida() {
        return estado.frota.every((navio) => navioFoiAfundado(navio));
    }

    function atualizarDicaAtual() {
        estado.indiceDicaAtual = atualizarDica({
            filaDicas: estado.filaDicas,
            indiceDicaAtual: estado.indiceDicaAtual,
            frota: estado.frota,
            navioFoiAfundado,
            elementos: elementosDica
        });
    }

    function iniciar(frota, filaDicas) {
        estado.frota = frota;
        estado.filaDicas = filaDicas;
        estado.casasRespondidas.clear();
        estado.acertosPorNavio = new Map(
            frota.map((navio) => [navio.id, new Set()])
        );
        estado.partidaFinalizada = false;
        estado.indiceDicaAtual = 0;

        atualizarDicaAtual();
    }

    function limpar() {
        estado.frota = [];
        estado.filaDicas = [];
        estado.casasRespondidas.clear();
        estado.acertosPorNavio.clear();
        estado.partidaFinalizada = false;
        estado.indiceDicaAtual = 0;
    }

    function processarTentativa(resultado) {
        const chaveCelula =
            `${resultado.indiceLinha}-${resultado.indiceColuna}`;

        if (estado.casasRespondidas.has(chaveCelula)) {
            mensagemCoordenadas.textContent =
                'Essa célula já foi explorada. Informe outra coordenada.';
            return false;
        }

        const celulas =
            tabuleiroGeografico.querySelectorAll('.celula-tabuleiro');

        const indiceCelula =
            obterIndiceCelula(resultado.indiceLinha, resultado.indiceColuna);

        const celula = celulas[indiceCelula];

        if (!celula) {
            mensagemCoordenadas.textContent =
                'Não foi possível localizar essa posição.';
            return false;
        }

        const navio = estado.frota.find((embarcacao) =>
            embarcacao.casas.some((casa) =>
                casa.linha === resultado.indiceLinha &&
                casa.coluna === resultado.indiceColuna
            )
        );

        const centroLatitude =
            formatarLatitude(resultado.latitudeCentro);

        const centroLongitude =
            formatarLongitude(resultado.longitudeCentro);

        const centroFormatado =
            `${centroLatitude}, ${centroLongitude}`;

        const informacaoAproximada = resultado.coordenadaExata
            ? ''
            : `Coordenada aproximada para o centro da célula (${centroFormatado}). `;

        let mensagemResultado;

        if (navio) {
            const acertos = estado.acertosPorNavio.get(navio.id);
            acertos.add(chaveCelula);

            celula.classList.add('respondida-correta');
            celula.setAttribute(
                'aria-label',
                `${centroFormatado}. Embarcação atingida.`
            );

            estado.casasRespondidas.set(chaveCelula, 'acerto');

            if (navioFoiAfundado(navio)) {
                mensagemResultado = 'Embarcação afundada!';
                atualizarDicaAtual();
            } else {
                mensagemResultado = 'Você atingiu uma embarcação!';
            }
        } else {
            celula.classList.add('respondida-incorreta');
            celula.setAttribute(
                'aria-label',
                `${centroFormatado}. Água.`
            );

            estado.casasRespondidas.set(chaveCelula, 'agua');
            mensagemResultado = 'Água! Nenhuma embarcação nessa posição.';
        }

        celula.disabled = true;

        if (frotaFoiDestruida()) {
            estado.partidaFinalizada = true;

            finalizarPartida({
                frota: estado.frota,
                casasRespondidas: estado.casasRespondidas,
                resultadoNavios,
                resultadoTentativas,
                resultadoAcertos,
                resultadoErros,
                tabuleiroFinal,
                tabuleiroGeografico,
                telaPartida,
                telaFim
            });

            mensagemResultado =
                'Toda a frota foi encontrada! Parabéns, missão concluída!';

            btnAbrirCoordenadas.disabled = true;
            btnAbrirCoordenadas.textContent = 'Partida concluída';
        }

        coordenadaSelecionada.textContent =
            informacaoAproximada + mensagemResultado;

        return true;
    }

    return {
        iniciar,
        limpar,
        processarTentativa
    };
}
