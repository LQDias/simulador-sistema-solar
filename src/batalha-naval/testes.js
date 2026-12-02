// Ferramenta temporária para validar uma partida completa pelo Console.
export function configurarTestePartida({
    obterFrota,
    iniciarFormulario,
    processarTentativa
}) {
    window.testarBatalhaNaval = function () {
        iniciarFormulario();

        const frota = obterFrota();
        const casasNavios = new Set();

        frota.forEach((navio) => {
            navio.casas.forEach((casa) => {
                casasNavios.add(`${casa.linha}-${casa.coluna}`);
            });
        });

        const casasAgua = [];

        for (let linha = 0; linha < 6; linha++) {
            for (let coluna = 0; coluna < 12; coluna++) {
                const chave = `${linha}-${coluna}`;

                if (!casasNavios.has(chave)) {
                    casasAgua.push({ linha, coluna });
                }
            }
        }

        casasAgua.sort(() => Math.random() - 0.5);

        const erros = casasAgua.slice(0, 8);

        erros.forEach((casa) => {
            processarTentativa({
                indiceLinha: casa.linha,
                indiceColuna: casa.coluna,
                latitudeCentro: 75 - casa.linha * 30,
                longitudeCentro: -165 + casa.coluna * 30,
                coordenadaExata: true
            });
        });

        frota.forEach((navio) => {
            navio.casas.forEach((casa) => {
                processarTentativa({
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
}
