// Eventos e validação do formulário de coordenadas geográficas.

export function configurarFormularioCoordenadas({
    elementos,
    partidaFinalizada,
    localizarCelula,
    processarTentativa
}) {
    const {
        abrir,
        popup,
        fechar,
        cancelar,
        formulario,
        latitude,
        hemisferioLatitude,
        longitude,
        hemisferioLongitude,
        mensagem
    } = elementos;

    function fecharFormulario() {
        if (popup.open) {
            popup.close();
        }
    }

    abrir.addEventListener('click', () => {
        if (partidaFinalizada()) {
            return;
        }

        mensagem.textContent = '';
        formulario.reset();

        if (!popup.open) {
            popup.showModal();
        }

        latitude.focus();
    });

    fechar.addEventListener('click', fecharFormulario);
    cancelar.addEventListener('click', fecharFormulario);

    popup.addEventListener('click', (event) => {
        if (event.target === popup) {
            fecharFormulario();
        }
    });

    formulario.addEventListener('submit', (event) => {
        event.preventDefault();

        if (partidaFinalizada()) {
            return;
        }

        const valorLatitude = latitude.value.trim();
        const valorLongitude = longitude.value.trim();

        const latitudeAbsoluta = Number(valorLatitude);
        const longitudeAbsoluta = Number(valorLongitude);

        if (
            valorLatitude === '' ||
            valorLongitude === '' ||
            !Number.isInteger(latitudeAbsoluta) ||
            !Number.isInteger(longitudeAbsoluta)
        ) {
            mensagem.textContent =
                'Informe valores numéricos inteiros para latitude e longitude.';
            return;
        }

        if (
            latitudeAbsoluta < 0 ||
            latitudeAbsoluta > 90 ||
            longitudeAbsoluta < 0 ||
            longitudeAbsoluta > 180
        ) {
            mensagem.textContent =
                'Coordenada inválida. Verifique os valores informados.';
            return;
        }

        const latitudeComSinal =
            hemisferioLatitude.value === 'N'
                ? latitudeAbsoluta
                : -latitudeAbsoluta;

        const longitudeComSinal =
            hemisferioLongitude.value === 'L'
                ? longitudeAbsoluta
                : -longitudeAbsoluta;

        const resultado = localizarCelula(
            latitudeComSinal,
            longitudeComSinal
        );

        const sucesso = processarTentativa(resultado);

        if (sucesso) {
            fecharFormulario();
        }
    });
}
