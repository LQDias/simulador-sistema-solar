// Validação e eventos da tela de preparação da turma.
export function configurarPreparacao({
    formulario,
    inputQuantidade,
    mensagemErro,
    aoPreparar
}) {
    formulario.addEventListener('submit', (event) => {
        event.preventDefault();

        const valor = inputQuantidade.value.trim();
        const quantidade = Number(valor);

        if (
            valor === '' ||
            !Number.isSafeInteger(quantidade) ||
            quantidade < 1
        ) {
            mensagemErro.textContent =
                'Informe uma quantidade inteira maior que zero.';

            inputQuantidade.setAttribute('aria-invalid', 'true');
            inputQuantidade.focus();
            return;
        }

        aoPreparar(quantidade);
    });

    inputQuantidade.addEventListener('input', () => {
        mensagemErro.textContent = '';
        inputQuantidade.removeAttribute('aria-invalid');
    });
}
