// Conversões e localização de coordenadas no tabuleiro geográfico.
import {
    LINHAS_TABULEIRO,
    COLUNAS_TABULEIRO,
    GRAUS_POR_CELULA,
    LATITUDE_MAXIMA,
    LONGITUDE_MAXIMA,
    obterLatitudeCentro,
    obterLongitudeCentro
} from './configuracao.js';

export function formatarLatitude(valor) {
    if (valor === 0) {
        return '0°';
    }

    return `${Math.abs(valor)}°${valor > 0 ? 'N' : 'S'}`;
}

export function formatarLongitude(valor) {
    if (valor === 0) {
        return '0°';
    }

    return `${Math.abs(valor)}°${valor > 0 ? 'L' : 'O'}`;
}

// Localiza a célula correspondente às coordenadas informadas.
export function localizarCelula(latitude, longitude) {
    const indiceLinha = Math.min(
        LINHAS_TABULEIRO - 1,
        Math.floor((LATITUDE_MAXIMA - latitude) / GRAUS_POR_CELULA)
    );

    const indiceColuna = Math.min(
        COLUNAS_TABULEIRO - 1,
        Math.floor((longitude + LONGITUDE_MAXIMA) / GRAUS_POR_CELULA)
    );

    const latitudeCentro = obterLatitudeCentro(indiceLinha);
    const longitudeCentro = obterLongitudeCentro(indiceColuna);

    const coordenadaExata =
        latitude === latitudeCentro &&
        longitude === longitudeCentro;

    return {
        indiceLinha,
        indiceColuna,
        latitudeCentro,
        longitudeCentro,
        coordenadaExata
    };
}
