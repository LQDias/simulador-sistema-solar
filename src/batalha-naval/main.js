import '../style.css';
import './style.css';
import mapaPlanisferio from './assets/planisferio-natural-earth.svg';
import { SorteioTurma } from './sorteio.js';
import { posicionarEmbarcacoes } from './embarcacoes.js';
import { obterRegiaoDaCelula } from './regioes.js';
import { formatarLatitude, formatarLongitude, localizarCelula } from './coordenadas.js';
import { construirTabuleiro } from './tabuleiro.js';
import { obterRegioesCentrais } from './dicas-interface.js';
import { criarControladorPartida } from './partida.js';
import { configurarInterfaceSorteio } from './sorteio-interface.js';

// Tela de fim de jogo
const telaFim = document.getElementById('tela-fim');
const tabuleiroFinal = document.getElementById('tabuleiro-final');

const resultadoNavios = document.getElementById('resultado-navios');
const resultadoTentativas = document.getElementById('resultado-tentativas');
const resultadoAcertos = document.getElementById('resultado-acertos');
const resultadoErros = document.getElementById('resultado-erros');

const btnJogarNovamente = document.getElementById('btn-jogar-novamente');
const btnFimConfig = document.getElementById('btn-fim-config');

// Elementos das telas
// Elementos das dicas geográficas
const dicaCategoria = document.getElementById('dica-categoria');
const dicaProgresso = document.getElementById('dica-progresso');
const dicaTitulo = document.getElementById('dica-titulo');
const dicaDescricao = document.getElementById('dica-descricao');
const dicaOrientacao = document.getElementById('dica-orientacao');
const tabuleiroGeografico = document.getElementById('tabuleiro-geografico');
const coordenadaSelecionada = document.getElementById('coordenada-selecionada');
const formPreparacao = document.getElementById('form-preparacao');
const inputQuantidade = document.getElementById('quantidade-alunos');
const mensagemErro = document.getElementById('mensagem-erro');

const telaPreparacao = document.getElementById('tela-preparacao');
const telaPartida = document.getElementById('tela-partida');

// Elementos do sorteio
const alunoSorteado = document.getElementById('aluno-sorteado');
const mensagemSorteio = document.getElementById('mensagem-sorteio');
const btnSortear = document.getElementById('btn-sortear');
const btnConfirmar = document.getElementById('btn-confirmar');
const btnAusente = document.getElementById('btn-ausente');
const btnVoltarConfig = document.getElementById('btn-voltar-config');

// Elementos do formulário de coordenadas
const btnAbrirCoordenadas = document.getElementById('btn-abrir-coordenadas');
const popupCoordenadas = document.getElementById('popup-coordenadas');
const btnFecharCoordenadas = document.getElementById('btn-fechar-coordenadas');
const btnCancelarCoordenadas = document.getElementById('btn-cancelar-coordenadas');
const formCoordenadas = document.getElementById('form-coordenadas');

const inputLatitude = document.getElementById('valor-latitude');
const hemisferioLatitude = document.getElementById('hemisferio-latitude');
const inputLongitude = document.getElementById('valor-longitude');
const hemisferioLongitude = document.getElementById('hemisferio-longitude');
const mensagemCoordenadas = document.getElementById('mensagem-coordenadas');

// Estado do sorteio da turma
let sorteio = null;

// Estado e regras da partida ficam encapsulados no controlador.
const estadoPartida = {
    frota: [],
    casasRespondidas: new Map(),
    acertosPorNavio: new Map(),
    partidaFinalizada: false,
    indiceDicaAtual: 0,
    filaDicas: []
};

const atualizarInterfaceSorteio = configurarInterfaceSorteio({
    obterSorteio: () => sorteio,
    elementos: {
        abrir: document.getElementById('btn-abrir-sorteio'),
        fechar: document.getElementById('btn-fechar-sorteio'),
        popup: document.getElementById('popup-sorteio'),
        alunoSorteado,
        mensagem: mensagemSorteio,
        sortear: btnSortear,
        confirmar: btnConfirmar,
        ausente: btnAusente,
        indicadorCiclo: document.getElementById('indicador-ciclo'),
        totalParticiparam: document.getElementById('total-participaram'),
        totalDisponiveis: document.getElementById('total-disponiveis'),
        totalAusentes: document.getElementById('total-ausentes'),
        totalSorteios: document.getElementById('total-sorteios'),
        listaHistorico: document.getElementById('lista-historico')
    }
});

const elementosDica = {
    categoria: dicaCategoria,
    progresso: dicaProgresso,
    titulo: dicaTitulo,
    descricao: dicaDescricao,
    orientacao: dicaOrientacao,
    painel: document.getElementById('painel-dica')
};

const controladorPartida = criarControladorPartida({
    estado: estadoPartida,
    elementos: {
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
    },
    formatarLatitude,
    formatarLongitude
});

// Iniciar uma nova partida
formPreparacao.addEventListener('submit', (event) => {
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

    sorteio = new SorteioTurma(quantidade);

    // Gerar a frota e preparar o estado da nova partida.
    const frota = posicionarEmbarcacoes();
    const filaDicas = frota.map((navio) => ({
        navioId: navio.id,
        regioes: obterRegioesCentrais(navio, obterRegiaoDaCelula)
    }));

    controladorPartida.iniciar(frota, filaDicas);

    btnAbrirCoordenadas.disabled = false;
    btnAbrirCoordenadas.textContent = 'Informar coordenadas';

    mensagemErro.textContent = '';
    inputQuantidade.removeAttribute('aria-invalid');

    telaPreparacao.hidden = true;
    telaPartida.hidden = false;

    alunoSorteado.textContent = '—';
    mensagemSorteio.textContent = 'Sorteie um aluno para começar.';

    btnSortear.disabled = false;
    btnSortear.hidden = false;
    btnSortear.textContent = 'Sortear aluno';

    btnConfirmar.disabled = true;
    btnAusente.disabled = true;

    atualizarInterfaceSorteio();
    construirTabuleiro(
        tabuleiroGeografico,
        coordenadaSelecionada,
        mapaPlanisferio,
        formatarLatitude,
        formatarLongitude
    );
});


// Limpar mensagem de erro ao corrigir o campo
inputQuantidade.addEventListener('input', () => {
    mensagemErro.textContent = '';
    inputQuantidade.removeAttribute('aria-invalid');
});


// Abrir formulário de coordenadas
btnAbrirCoordenadas.addEventListener('click', () => {
    if (estadoPartida.partidaFinalizada) {
        return;
    }

    mensagemCoordenadas.textContent = '';
    formCoordenadas.reset();

    if (!popupCoordenadas.open) {
        popupCoordenadas.showModal();
    }

    inputLatitude.focus();
});


// Fechar formulário
btnFecharCoordenadas.addEventListener('click', fecharFormularioCoordenadas);
btnCancelarCoordenadas.addEventListener('click', fecharFormularioCoordenadas);

function fecharFormularioCoordenadas() {
    if (popupCoordenadas.open) {
        popupCoordenadas.close();
    }
}


// Impedir fechamento acidental ao clicar dentro do diálogo
popupCoordenadas.addEventListener('click', (event) => {
    if (event.target === popupCoordenadas) {
        fecharFormularioCoordenadas();
    }
});


// Registrar uma resposta
formCoordenadas.addEventListener('submit', (event) => {
    event.preventDefault();

    if (estadoPartida.partidaFinalizada) {
        return;
    }

    const valorLatitude = inputLatitude.value.trim();
    const valorLongitude = inputLongitude.value.trim();

    const latitudeAbsoluta = Number(valorLatitude);
    const longitudeAbsoluta = Number(valorLongitude);

    // Verificar preenchimento e valores inteiros.
    if (
        valorLatitude === '' ||
        valorLongitude === '' ||
        !Number.isInteger(latitudeAbsoluta) ||
        !Number.isInteger(longitudeAbsoluta)
    ) {
        mensagemCoordenadas.textContent =
            'Informe valores numéricos inteiros para latitude e longitude.';
        return;
    }

    // Verificar limites geográficos.
    if (
        latitudeAbsoluta < 0 ||
        latitudeAbsoluta > 90 ||
        longitudeAbsoluta < 0 ||
        longitudeAbsoluta > 180
    ) {
        mensagemCoordenadas.textContent =
            'Coordenada inválida. Verifique os valores informados.';
        return;
    }

    // Converter para coordenadas com sinal.
    const latitude =
        hemisferioLatitude.value === 'N'
            ? latitudeAbsoluta
            : -latitudeAbsoluta;

    const longitude =
        hemisferioLongitude.value === 'L'
            ? longitudeAbsoluta
            : -longitudeAbsoluta;

    const resultado = localizarCelula(latitude, longitude);

    const sucesso = controladorPartida.processarTentativa(resultado);

    // Só fechar o formulário quando a tentativa for registrada.
    if (sucesso) {
        fecharFormularioCoordenadas();
    }
});


// Encerrar a partida
btnVoltarConfig.addEventListener('click', () => {
    const desejaEncerrar = window.confirm(
        'Deseja encerrar esta partida? O histórico e o sorteio atual serão perdidos.'
    );

    if (!desejaEncerrar) {
        return;
    }

    sorteio = null;
    controladorPartida.limpar();

    const popupSorteio = document.getElementById('popup-sorteio');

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


// Jogar novamente com a mesma quantidade de alunos
btnJogarNovamente.addEventListener('click', () => {
    telaFim.hidden = true;
    telaPreparacao.hidden = false;

    // O formulário inicia uma nova partida e gera outra frota.
    formPreparacao.requestSubmit();
});


// Voltar à configuração
btnFimConfig.addEventListener('click', () => {
    telaFim.hidden = true;
    telaPreparacao.hidden = false;

    sorteio = null;
    controladorPartida.limpar();

    inputQuantidade.focus();
});

// Função temporária para testar a partida completa pelo Console
window.testarBatalhaNaval = function () {
    // Iniciar uma nova partida com 30 alunos
    inputQuantidade.value = 30;
    formPreparacao.requestSubmit();

    const casasNavios = new Set();

    // Registrar todas as posições ocupadas pelos navios
    estadoPartida.frota.forEach((navio) => {
        navio.casas.forEach((casa) => {
            casasNavios.add(`${casa.linha}-${casa.coluna}`);
        });
    });

    // Criar uma lista de todas as casas vazias
    const casasAgua = [];

    for (let linha = 0; linha < 6; linha++) {
        for (let coluna = 0; coluna < 12; coluna++) {
            const chave = `${linha}-${coluna}`;

            if (!casasNavios.has(chave)) {
                casasAgua.push({ linha, coluna });
            }
        }
    }

    // Embaralhar as casas de água
    casasAgua.sort(() => Math.random() - 0.5);

    // Escolher 8 erros artificiais
    const erros = casasAgua.slice(0, 8);

    // Registrar os erros
    erros.forEach((casa) => {
        controladorPartida.processarTentativa({
            indiceLinha: casa.linha,
            indiceColuna: casa.coluna,
            latitudeCentro: 75 - casa.linha * 30,
            longitudeCentro: -165 + casa.coluna * 30,
            coordenadaExata: true
        });
    });

    // Registrar os acertos em todas as embarcações
    estadoPartida.frota.forEach((navio) => {
        navio.casas.forEach((casa) => {
            controladorPartida.processarTentativa({
                indiceLinha: casa.linha,
                indiceColuna: casa.coluna,
                latitudeCentro: 75 - casa.linha * 30,
                longitudeCentro: -165 + casa.coluna * 30,
                coordenadaExata: true
            });
        });
    });

    console.log('Teste concluído!');
    console.log('Erros artificiais:', erros.length);
    console.log('Acertos:', casasNavios.size);
    console.log('Total de tentativas:', erros.length + casasNavios.size);
};