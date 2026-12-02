export const ANO_REFERENCIA = 2023;
export const DIAS_NO_ANO = 365;

// Índices dos dias do ano, começando em zero.
// Datas correspondentes aos eventos astronômicos de 2023.
export const EVENTOS = Object.freeze({
    equinocioMarco: 78,       // 20 de março
    solsticioJunho: 171,      // 21 de junho
    equinocioSetembro: 265,   // 23 de setembro
    solsticioDezembro: 355    // 22 de dezembro
});

export const PERIODOS_DESTAQUE = [
    {
        inicio: 68,  // 10 de março
        fim: 88,     // 30 de março
        texto: 'Estamos próximos ao equinócio de março. O Sol cruza o equador celeste em direção ao norte, marcando o início da primavera astronômica no Hemisfério Norte e do outono no Sul.'
    },
    {
        inicio: 161, // 11 de junho
        fim: 181,    // 1º de julho
        texto: 'Estamos próximos ao solstício de junho. O Hemisfério Norte apresenta sua maior inclinação em direção ao Sol, recebendo os dias mais longos do ano, enquanto o Hemisfério Sul apresenta os mais curtos.'
    },
    {
        inicio: 255, // 13 de setembro
        fim: 275,    // 3 de outubro
        texto: 'Estamos próximos ao equinócio de setembro. O Sol cruza o equador celeste em direção ao sul, marcando o início do outono astronômico no Hemisfério Norte e da primavera no Sul.'
    },
    {
        inicio: 345, // 12 de dezembro
        fim: 364,    // 31 de dezembro
        texto: 'Estamos próximos ao solstício de dezembro. O Hemisfério Sul apresenta sua maior inclinação em direção ao Sol, recebendo os dias mais longos do ano, enquanto o Hemisfério Norte apresenta os mais curtos.'
    }
];
