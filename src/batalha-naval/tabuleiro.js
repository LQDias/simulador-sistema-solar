// Construção e revelação visual do tabuleiro geográfico.

export function construirTabuleiro(tabuleiroGeografico, coordenadaSelecionada, mapaPlanisferio, formatarLatitude, formatarLongitude) {
    tabuleiroGeografico.replaceChildren();

    coordenadaSelecionada.textContent =
        'Informe as coordenadas para localizar uma célula.';

    const quantidadeLinhas = 6;
    const quantidadeColunas = 12;

    // Rótulos de longitude da borda superior.
    const cantoSuperior = document.createElement('div');
    cantoSuperior.className = 'celula-eixo';
    tabuleiroGeografico.appendChild(cantoSuperior);

    for (let coluna = 0; coluna < quantidadeColunas; coluna++) {
        const longitudeCentro = -165 + coluna * 30;
        const rotulo = document.createElement('div');

        rotulo.className = 'celula-cabecalho coordenada-borda-longitude';
        rotulo.textContent = formatarLongitude(longitudeCentro);

        tabuleiroGeografico.appendChild(rotulo);
    }

    const cantoSuperiorDireito = document.createElement('div');
    cantoSuperiorDireito.className = 'celula-eixo';
    tabuleiroGeografico.appendChild(cantoSuperiorDireito);

    // Criar as seis linhas do tabuleiro.
    for (let linha = 0; linha < quantidadeLinhas; linha++) {
        const latitudeCentro = 75 - linha * 30;
        const latitudeFormatada = formatarLatitude(latitudeCentro);

        // Latitude na borda esquerda.
        const rotuloEsquerdo = document.createElement('div');

        rotuloEsquerdo.className =
            'celula-eixo coordenada-borda-latitude';

        rotuloEsquerdo.textContent = latitudeFormatada;

        tabuleiroGeografico.appendChild(rotuloEsquerdo);

        // Células da linha.
        for (let coluna = 0; coluna < quantidadeColunas; coluna++) {
            const longitudeCentro = -165 + coluna * 30;

            const celula = document.createElement('button');

            celula.type = 'button';
            celula.className = 'celula-tabuleiro';
            celula.disabled = false;
            // Recortar a imagem para mostrar a região correspondente à célula.
            celula.style.backgroundImage = `url("${mapaPlanisferio}")`;
            celula.style.backgroundSize = '1200% 600%';
            celula.style.backgroundPosition = `
                ${(coluna / 11) * 100}% ${(linha / 5) * 100}%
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
        const longitudeCentro = -165 + coluna * 30;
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
            const indice = casa.linha * 12 + casa.coluna;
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
