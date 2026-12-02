// Dimensões e coordenadas-base do tabuleiro geográfico.

export const LINHAS_TABULEIRO = 6;
export const COLUNAS_TABULEIRO = 12;
export const GRAUS_POR_CELULA = 30;
export const LATITUDE_MAXIMA = 90;
export const LONGITUDE_MAXIMA = 180;

const LATITUDE_CENTRO_INICIAL = LATITUDE_MAXIMA - GRAUS_POR_CELULA / 2;
const LONGITUDE_CENTRO_INICIAL = -LONGITUDE_MAXIMA + GRAUS_POR_CELULA / 2;

export function obterLatitudeCentro(indiceLinha) {
    return LATITUDE_CENTRO_INICIAL - indiceLinha * GRAUS_POR_CELULA;
}

export function obterLongitudeCentro(indiceColuna) {
    return LONGITUDE_CENTRO_INICIAL + indiceColuna * GRAUS_POR_CELULA;
}

export function obterIndiceCelula(indiceLinha, indiceColuna) {
    return indiceLinha * COLUNAS_TABULEIRO + indiceColuna;
}
