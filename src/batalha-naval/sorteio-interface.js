// Configura os controles, estatísticas e histórico do sorteio da turma.
export function configurarInterfaceSorteio({ obterSorteio, elementos }) {
    const {
        abrir,
        fechar,
        popup,
        alunoSorteado,
        mensagem,
        sortear,
        confirmar,
        ausente,
        indicadorCiclo,
        totalParticiparam,
        totalDisponiveis,
        totalAusentes,
        totalSorteios,
        listaHistorico
    } = elementos;

    function atualizarInterface() {
        const sorteio = obterSorteio();

        if (!sorteio) {
            return;
        }

        const resumo = sorteio.obterResumo();

        indicadorCiclo.textContent = `Ciclo ${resumo.ciclo}`;
        totalParticiparam.textContent = resumo.jaJogaram;
        totalDisponiveis.textContent = resumo.disponiveis;
        totalAusentes.textContent = resumo.ausentes;

        totalSorteios.textContent =
            `${sorteio.historico.length} ${
                sorteio.historico.length === 1 ? 'registro' : 'registros'
            }`;

        renderizarHistorico(sorteio.historico);
    }

    function renderizarHistorico(historico) {
        listaHistorico.replaceChildren();

        if (historico.length === 0) {
            const vazio = document.createElement('li');

            vazio.className = 'historico-vazio';
            vazio.textContent = 'Nenhum aluno sorteado ainda.';

            listaHistorico.appendChild(vazio);
            return;
        }

        const textosStatus = {
            aguardando: 'Aguardando',
            participou: 'Participou',
            ausente: 'Ausente'
        };

        historico.slice(0, 12).forEach((registro) => {
            const item = document.createElement('li');
            item.className = 'historico-item';

            const identificacao = document.createElement('span');
            identificacao.textContent =
                `Aluno ${String(registro.numero).padStart(2, '0')} · Ciclo ${registro.ciclo}`;

            const status = document.createElement('span');
            status.className = `historico-status status-${registro.status}`;
            status.textContent = textosStatus[registro.status];

            item.append(identificacao, status);
            listaHistorico.appendChild(item);
        });
    }

    function realizarSorteio() {
        const sorteio = obterSorteio();

        if (!sorteio || sorteio.alunoAtual !== null) {
            return;
        }

        const resultado = sorteio.sortearAluno();

        alunoSorteado.textContent =
            String(resultado.numero).padStart(2, '0');

        mensagem.textContent = resultado.cicloReiniciado
            ? 'Um novo ciclo começou. Os alunos ausentes voltaram a ficar disponíveis.'
            : 'Aluno sorteado! Confirme a presença ou marque a ausência.';

        sortear.hidden = true;
        confirmar.disabled = false;
        ausente.disabled = false;

        atualizarInterface();
    }

    abrir.addEventListener('click', () => {
        if (!popup.open) {
            popup.showModal();
        }

        const sorteio = obterSorteio();

        if (sorteio && sorteio.alunoAtual === null) {
            realizarSorteio();
        }
    });

    fechar.addEventListener('click', () => {
        popup.close();
    });

    sortear.addEventListener('click', realizarSorteio);

    confirmar.addEventListener('click', () => {
        const sorteio = obterSorteio();

        if (!sorteio || sorteio.alunoAtual === null) {
            return;
        }

        const numero = sorteio.confirmarPresenca();

        alunoSorteado.textContent =
            String(numero).padStart(2, '0');

        mensagem.textContent =
            `Aluno ${String(numero).padStart(2, '0')} confirmado. A missão pode começar!`;

        confirmar.disabled = true;
        ausente.disabled = true;
        sortear.hidden = false;
        sortear.disabled = false;
        sortear.textContent = 'Sortear próximo aluno';

        atualizarInterface();
    });

    ausente.addEventListener('click', () => {
        const sorteio = obterSorteio();

        if (!sorteio || sorteio.alunoAtual === null) {
            return;
        }

        const numero = sorteio.marcarAusente();

        alunoSorteado.textContent = '—';
        mensagem.textContent =
            `Aluno ${String(numero).padStart(2, '0')} marcado como ausente. Sorteie o próximo.`;

        confirmar.disabled = true;
        ausente.disabled = true;
        sortear.hidden = false;
        sortear.disabled = false;
        sortear.textContent = 'Sortear próximo aluno';

        atualizarInterface();
    });

    return atualizarInterface;
}
