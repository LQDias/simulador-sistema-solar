// Conversões e localização de coordenadas no tabuleiro geográfico.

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
        5,
        Math.floor((90 - latitude) / 30)
    );

    const indiceColuna = Math.min(
        11,
        Math.floor((longitude + 180) / 30)
    );

    const latitudeCentro = 75 - indiceLinha * 30;
    const longitudeCentro = -165 + indiceColuna * 30;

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
