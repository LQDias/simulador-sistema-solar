import { DIAS_NO_ANO, EVENTOS } from '../utils/astronomy.js';

export class Simulador2D {
    desenharRaiosSolares(ctx, cx, cy, raio) {
        const inicioX = Math.max(0, cx - raio - 85);
        const fimX = cx - raio - 5;

        ctx.save();

        ctx.strokeStyle = 'rgba(255, 205, 95, 0.75)';
        ctx.fillStyle = 'rgba(255, 205, 95, 0.75)';
        ctx.lineWidth = 1.5;

        // Três raios paralelos apontando para a Terra
        [-28, 0, 28].forEach(offset => {
            const y = cy + offset;

            ctx.beginPath();
            ctx.moveTo(inicioX, y);
            ctx.lineTo(fimX, y);
            ctx.stroke();

            // Ponta indicando a direção da luz
            ctx.beginPath();
            ctx.moveTo(fimX, y);
            ctx.lineTo(fimX - 7, y - 4);
            ctx.lineTo(fimX - 7, y + 4);
            ctx.closePath();
            ctx.fill();
        });

        // Identificação da fonte luminosa
        ctx.fillStyle = '#ffd477';
        ctx.font = 'bold 10px sans-serif';
        ctx.fillText('LUZ SOLAR', inicioX, cy - 40);

        ctx.restore();
    }

    constructor(containerId) {
        this.container = document.getElementById(containerId);

        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.container.appendChild(this.canvas);

        this.texturaProjetada = null;
        this.ultimoDiaDesenhado = null;

        this.carregarTextura();

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    carregarTextura() {
        const imagem = new Image();

        imagem.onload = () => {
            const tamanho = 512;

            const canvasOrigem = document.createElement('canvas');
            canvasOrigem.width = imagem.width;
            canvasOrigem.height = imagem.height;

            const ctxOrigem = canvasOrigem.getContext('2d');
            ctxOrigem.drawImage(imagem, 0, 0);

            const dadosOrigem = ctxOrigem.getImageData(
                0, 0, imagem.width, imagem.height
            ).data;

            const canvasProjetado = document.createElement('canvas');
            canvasProjetado.width = tamanho;
            canvasProjetado.height = tamanho;

            const ctxProjetado = canvasProjetado.getContext('2d');
            const dadosProjetados = ctxProjetado.createImageData(
                tamanho, tamanho
            );

            for (let y = 0; y < tamanho; y++) {
                for (let x = 0; x < tamanho; x++) {
                    const nx = (2 * x / (tamanho - 1)) - 1;
                    const ny = 1 - (2 * y / (tamanho - 1));

                    const distancia = nx * nx + ny * ny;

                    if (distancia > 1) continue;

                    const nz = Math.sqrt(1 - distancia);

                    // Projeção ortográfica da esfera
                    const latitude = Math.asin(ny);
                    const longitude = Math.atan2(nx, nz);

                    const u = (
                        longitude / (2 * Math.PI) + 0.5
                    ) * imagem.width;

                    const v = (
                        0.5 - latitude / Math.PI
                    ) * imagem.height;

                    const origemX = Math.min(
                        imagem.width - 1,
                        Math.max(0, Math.floor(u))
                    );

                    const origemY = Math.min(
                        imagem.height - 1,
                        Math.max(0, Math.floor(v))
                    );

                    const indiceOrigem = (
                        origemY * imagem.width + origemX
                    ) * 4;

                    const indiceDestino = (
                        y * tamanho + x
                    ) * 4;

                    dadosProjetados.data[indiceDestino] =
                        dadosOrigem[indiceOrigem];

                    dadosProjetados.data[indiceDestino + 1] =
                        dadosOrigem[indiceOrigem + 1];

                    dadosProjetados.data[indiceDestino + 2] =
                        dadosOrigem[indiceOrigem + 2];

                    dadosProjetados.data[indiceDestino + 3] = 255;
                }
            }

            ctxProjetado.putImageData(dadosProjetados, 0, 0);
            this.texturaProjetada = canvasProjetado;

            // A textura pode terminar de carregar depois do primeiro desenho.
            // Redesenha a Terra com o dia atualmente selecionado.
            if (this.ultimoDiaDesenhado !== null) {
                this.desenhar(this.ultimoDiaDesenhado);
            }
        };

        imagem.onerror = () => {
            console.error('Não foi possível carregar a textura terrestre.');
        };

        imagem.src = '/textures/earth_2d.jpg';
    }

    resize() {
        this.width = this.container.clientWidth;
        this.height = this.container.clientHeight || 200;

        this.canvas.width = this.width;
        this.canvas.height = this.height;

        // Redimensionar o canvas limpa o conteúdo; redesenha o último dia exibido.
        if (this.ultimoDiaDesenhado !== null) {
            this.desenhar(this.ultimoDiaDesenhado);
        }
    }

    desenhar(dia) {
        this.ultimoDiaDesenhado = dia;

        const ctx = this.ctx;
        const cx = this.width / 2;
        const cy = this.height / 2;
        const raioTerra = 60;

        ctx.clearRect(0, 0, this.width, this.height);

        // Linhas de referência
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.15)';
        ctx.lineWidth = 2;

        // Raios solares vindos da esquerda
        this.desenharRaiosSolares(ctx, cx, cy, raioTerra);

        for (let i = -raioTerra; i <= raioTerra; i += 20) {
            ctx.beginPath();
            ctx.moveTo(0, cy + i);
            ctx.lineTo(cx - 10, cy + i);
            ctx.stroke();
        }

        // Ângulo orbital
        const anguloOrbita =
            ((dia - EVENTOS.equinocioMarco) / DIAS_NO_ANO)
            * Math.PI * 2;

        const inclinacaoMaxima = 23.5 * (Math.PI / 180);

        const inclinacaoVisualEixo =
            -Math.sin(anguloOrbita) * inclinacaoMaxima;

        // Recorte circular da Terra
        ctx.save();

        ctx.beginPath();
        ctx.arc(cx, cy, raioTerra, 0, Math.PI * 2);
        ctx.clip();

        if (this.texturaProjetada) {
            // A superfície terrestre deve acompanhar a inclinação do eixo.
            // A iluminação permanece fora desta transformação, pois depende do Sol.
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(inclinacaoVisualEixo);
            ctx.drawImage(
                this.texturaProjetada,
                -raioTerra,
                -raioTerra,
                raioTerra * 2,
                raioTerra * 2
            );
            ctx.restore();
        } else {
            ctx.fillStyle = '#12518f';
            ctx.fillRect(
                cx - raioTerra,
                cy - raioTerra,
                raioTerra * 2,
                raioTerra * 2
            );
        }

        
        // Iluminação proveniente da esquerda
        const luz = ctx.createRadialGradient(
            cx - raioTerra * 0.65,
            cy - raioTerra * 0.25,
            2,
            cx - raioTerra * 0.3,
            cy,
            raioTerra * 1.2
        );

        luz.addColorStop(0, 'rgba(255, 230, 170, 0.22)');
        luz.addColorStop(0.55, 'rgba(255, 220, 150, 0.08)');
        luz.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = luz;
        ctx.fillRect(
            cx - raioTerra,
            cy - raioTerra,
            raioTerra * 2,
            raioTerra * 2
        );

        // Sombra noturna mais intensa
        const sombra = ctx.createLinearGradient(
            cx - raioTerra,
            cy,
            cx + raioTerra,
            cy
        );

        sombra.addColorStop(0.00, 'rgba(1, 5, 15, 0.00)');
        sombra.addColorStop(0.35, 'rgba(1, 5, 15, 0.03)');
        sombra.addColorStop(0.48, 'rgba(1, 5, 15, 0.30)');
        sombra.addColorStop(0.58, 'rgba(1, 5, 15, 0.75)');
        sombra.addColorStop(0.72, 'rgba(1, 5, 15, 0.94)');
        sombra.addColorStop(1.00, 'rgba(1, 5, 15, 0.97)');

        ctx.fillStyle = sombra;
        ctx.fillRect(
            cx - raioTerra,
            cy - raioTerra,
            raioTerra * 2,
            raioTerra * 2
        );
        ctx.restore();

        // Contorno do globo
        ctx.beginPath();
        ctx.arc(cx, cy, raioTerra, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(120, 190, 255, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Eixo terrestre e Equador
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(inclinacaoVisualEixo);

        ctx.strokeStyle = '#ff5555';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);

        ctx.beginPath();
        ctx.moveTo(0, -raioTerra - 8);
        ctx.lineTo(0, raioTerra + 8);
        ctx.stroke();

        ctx.setLineDash([]);

        ctx.fillStyle = '#ff5555';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('N', -5, -raioTerra - 20);
        ctx.fillText('S', -5, raioTerra + 28);

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(-raioTerra - 5, 0);
        ctx.lineTo(raioTerra + 5, 0);
        ctx.stroke();

        ctx.fillStyle = '#fff';
        ctx.font = '10px sans-serif';
        ctx.fillText('Equador', raioTerra + 8, 4);

        ctx.restore();
    }
}