// Apresentação dos resultados ao concluir uma partida.
import { revelarFrota } from './tabuleiro.js';

export function finalizarPartida({
    frota,
    casasRespondidas,
    resultadoNavios,
    resultadoTentativas,
    resultadoAcertos,
    resultadoErros,
    tabuleiroFinal,
    tabuleiroGeografico,
    telaPartida,
    telaFim
}) {
    const totalNavios = frota.length;
    const totalAcertos = frota.reduce(
        (total, navio) => total + navio.tamanho,
        0
    );

    const totalTentativas = casasRespondidas.size;
    const totalErros = totalTentativas - totalAcertos;

    resultadoNavios.textContent =
        `${totalNavios}/${totalNavios}`;

    resultadoTentativas.textContent = totalTentativas;
    resultadoAcertos.textContent = totalAcertos;
    resultadoErros.textContent = totalErros;

    revelarFrota(tabuleiroFinal, tabuleiroGeografico, frota);

    telaPartida.hidden = true;
    telaFim.hidden = false;
}
