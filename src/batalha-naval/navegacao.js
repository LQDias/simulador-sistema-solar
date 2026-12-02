// Eventos de navegação entre preparação, partida e resultados.
export function configurarNavegacao({
    elementos,
    limparSorteio,
    limparPartida
}) {
    const {
        voltarConfig,
        jogarNovamente,
        fimConfig,
        popupSorteio,
        popupCoordenadas,
        telaPartida,
        telaFim,
        telaPreparacao,
        inputQuantidade,
        formularioPreparacao
    } = elementos;

    voltarConfig.addEventListener('click', () => {
        const desejaEncerrar = window.confirm(
            'Deseja encerrar esta partida? O histórico e o sorteio atual serão perdidos.'
        );

        if (!desejaEncerrar) {
            return;
        }

        limparSorteio();
        limparPartida();

        if (popupSorteio?.open) {
            popupSorteio.close();
        }

        if (popupCoordenadas.open) {
            popupCoordenadas.close();
        }

        telaPartida.hidden = true;
        telaPreparacao.hidden = false;
        inputQuantidade.focus();
    });

    jogarNovamente.addEventListener('click', () => {
        telaFim.hidden = true;
        telaPreparacao.hidden = false;
        formularioPreparacao.requestSubmit();
    });

    fimConfig.addEventListener('click', () => {
        telaFim.hidden = true;
        telaPreparacao.hidden = false;

        limparSorteio();
        limparPartida();

        inputQuantidade.focus();
    });
}
