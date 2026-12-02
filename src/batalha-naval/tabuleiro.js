// Construção e revelação visual do tabuleiro geográfico.
import {
    LINHAS_TABULEIRO,
    COLUNAS_TABULEIRO,
    obterLatitudeCentro,
    obterLongitudeCentro,
    obterIndiceCelula,
    GRAUS_POR_CELULA
} from './configuracao.js';

export function construirTabuleiro(tabuleiroGeografico, coordenadaSelecionada, mapaPlanisferio, formatarLatitude, formatarLongitude) {
    tabuleiroGeografico.replaceChildren();

    coordenadaSelecionada.textContent =
        'Informe as coordenadas para localizar uma célula.';

    const quantidadeLinhas = LINHAS_TABULEIRO;
    const quantidadeColunas = COLUNAS_TABULEIRO;

    // Rótulos de longitude da borda superior.
    const cantoSuperior = document.createElement('div');
    cantoSuperior.className = 'celula-eixo';
    tabuleiroGeografico.appendChild(cantoSuperior);

    for (let coluna = 0; coluna < quantidadeColunas; coluna++) {
        const longitudeCentro = obterLongitudeCentro(coluna);
        const rotulo = document.createElement('div');

        rotulo.className = 'celula-cabecalho coordenada-borda-longitude';
        rotulo.textContent = formatarLongitude(longitudeCentro);

        tabuleiroGeografico.appendChild(rotulo);
    }

    const cantoSuperiorDireito = document.createElement('div');
    cantoSuperiorDireito.className = 'celula-eixo';
    tabuleiroGeografico.appendChild(cantoSuperiorDireito);

    // Criar as linhas do tabuleiro.
    for (let linha = 0; linha < quantidadeLinhas; linha++) {
        const latitudeCentro = obterLatitudeCentro(linha);
        const latitudeFormatada = formatarLatitude(latitudeCentro);

        // Latitude na borda esquerda.
        const rotuloEsquerdo = document.createElement('div');

        rotuloEsquerdo.className =
            'celula-eixo coordenada-borda-latitude';

        rotuloEsquerdo.textContent = latitudeFormatada;

        tabuleiroGeografico.appendChild(rotuloEsquerdo);

        // Células da linha.
        for (let coluna = 0; coluna < quantidadeColunas; coluna++) {
            const longitudeCentro = obterLongitudeCentro(coluna);

            const celula = document.createElement('button');

            celula.type = 'button';
            celula.className = 'celula-tabuleiro';
            celula.disabled = false;
            // Recortar a imagem para mostrar a região correspondente à célula.
            celula.style.backgroundImage = `url("${mapaPlanisferio}")`;
            celula.style.backgroundSize = `${COLUNAS_TABULEIRO * 100}% ${LINHAS_TABULEIRO * 100}%`;
            celula.style.backgroundPosition = `
                ${(coluna / (COLUNAS_TABULEIRO - 1)) * 100}% ${(linha / (LINHAS_TABULEIRO - 1)) * 100}%
            `;
            celula.style.backgroundRepeat = 'no-repeat';

            const longitudeFormatada =
                formatarLongitude(longitudeCentro);

            celula.dataset.coordenada =
                `${latitudeFormatada}, ${longitudeFormatada}`;

            celula.setAttribute(
                'aria-label',
                `Célula com centro em ${latitudeFormatada}, ${longitudeFormatada}`
            );

            tabuleiroGeografico.appendChild(celula);
        }

        // Latitude na borda direita.
        const rotuloDireito = document.createElement('div');

        rotuloDireito.className =
            'celula-eixo coordenada-borda-latitude';

        rotuloDireito.textContent = latitudeFormatada;

        tabuleiroGeografico.appendChild(rotuloDireito);
    }

    // Rótulos de longitude da borda inferior.
    const cantoInferior = document.createElement('div');
    cantoInferior.className = 'celula-eixo';
    tabuleiroGeografico.appendChild(cantoInferior);

    for (let coluna = 0; coluna < quantidadeColunas; coluna++) {
        const longitudeCentro = obterLongitudeCentro(coluna);
        const rotulo = document.createElement('div');

        rotulo.className = 'celula-cabecalho coordenada-borda-longitude';
        rotulo.textContent = formatarLongitude(longitudeCentro);

        tabuleiroGeografico.appendChild(rotulo);
    }

    const cantoInferiorDireito = document.createElement('div');
    cantoInferiorDireito.className = 'celula-eixo';
    tabuleiroGeografico.appendChild(cantoInferiorDireito);
}

export function revelarFrota(tabuleiroFinal, tabuleiroGeografico, frota) {
    tabuleiroFinal.replaceChildren();

    // Copiar o tabuleiro atual, preservando as coordenadas das bordas.
    const tabuleiroRevelado = tabuleiroGeografico.cloneNode(true);

    const celulas =
        tabuleiroRevelado.querySelectorAll('.celula-tabuleiro');

    frota.forEach((navio) => {
        navio.casas.forEach((casa) => {
            const indice = obterIndiceCelula(casa.linha, casa.coluna);
            const celula = celulas[indice];

            if (celula) {
                celula.classList.remove(
                    'respondida-correta',
                    'respondida-incorreta'
                );

                celula.classList.add('navio-revelado');
                celula.disabled = true;

                celula.setAttribute(
                    'aria-label',
                    'Embarcação revelada'
                );
            }
        });
    });

    tabuleiroFinal.replaceChildren(...tabuleiroRevelado.children);
}
