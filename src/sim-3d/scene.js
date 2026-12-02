import * as THREE from 'three';

export class Cenario3D {
    constructor(container) {
        this.container = container;
        this.scene = new THREE.Scene();

        this.criarFundoEspacial();

        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            powerPreference: 'high-performance'
        });

        // Limita a resolução interna para evitar sobrecarga da GPU
        this.renderer.setPixelRatio(
            Math.min(window.devicePixelRatio || 1, 1.5)
        );

        this.renderer.setSize(
            this.container.clientWidth,
            this.container.clientHeight
        );

        this.container.appendChild(this.renderer.domElement);

        this.camera = new THREE.PerspectiveCamera(
            60,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            1000
        );

        this.camera.position.set(0, 15, 25);
        this.camera.lookAt(0, 0, 0);

        this.configurarIluminacao();
        this.criarElementosEstaticos();

        window.addEventListener('resize', () => this.resize());
    }

    criarFundoEspacial() {
        // Fundo com nebulosas discretas
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;

        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#020611';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Regiões de nebulosidade
        const nebulosas = [
            {
                x: 450, y: 350, raio: 380,
                cor: 'rgba(25, 45, 110, 0.18)'
            },
            {
                x: 1450, y: 650, raio: 450,
                cor: 'rgba(65, 25, 105, 0.13)'
            },
            {
                x: 1100, y: 200, raio: 300,
                cor: 'rgba(15, 65, 100, 0.12)'
            }
        ];

        nebulosas.forEach(n => {
            const gradiente = ctx.createRadialGradient(
                n.x, n.y, 0,
                n.x, n.y, n.raio
            );

            gradiente.addColorStop(0, n.cor);
            gradiente.addColorStop(1, 'rgba(0, 0, 0, 0)');

            ctx.fillStyle = gradiente;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        });

        const texturaFundo = new THREE.CanvasTexture(canvas);
        texturaFundo.mapping = THREE.EquirectangularReflectionMapping;
        texturaFundo.colorSpace = THREE.SRGBColorSpace;

        this.scene.background = texturaFundo;

        // Campo de estrelas ao redor do sistema
        const quantidadeEstrelas = 1800;
        const posicoes = [];
        const cores = [];

        const paleta = [
            new THREE.Color(0xffffff),
            new THREE.Color(0xb8d8ff),
            new THREE.Color(0xffe5c2),
            new THREE.Color(0x9dbaff)
        ];

        for (let i = 0; i < quantidadeEstrelas; i++) {
            // Distribuição uniforme sobre uma esfera
            const u = Math.random() * 2 - 1;
            const angulo = Math.random() * Math.PI * 2;

            const distancia = 90;
            const horizontal = Math.sqrt(1 - u * u);

            const x = distancia * horizontal * Math.cos(angulo);
            const y = distancia * u;
            const z = distancia * horizontal * Math.sin(angulo);

            posicoes.push(x, y, z);

            const cor = paleta[
                Math.floor(Math.random() * paleta.length)
            ];

            cores.push(cor.r, cor.g, cor.b);
        }

        const geometriaEstrelas = new THREE.BufferGeometry();

        geometriaEstrelas.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(posicoes, 3)
        );

        geometriaEstrelas.setAttribute(
            'color',
            new THREE.Float32BufferAttribute(cores, 3)
        );

        const materialEstrelas = new THREE.PointsMaterial({
            size: 1.3,
            sizeAttenuation: false,
            vertexColors: true,
            transparent: true,
            opacity: 0.85,
            depthWrite: false
        });

        this.estrelas = new THREE.Points(
            geometriaEstrelas,
            materialEstrelas
        );

        this.scene.add(this.estrelas);
    }

    configurarIluminacao() {
        const sunLight = new THREE.PointLight(
            0xffffff,
            1800,
            100,
            2
        );

        sunLight.position.set(0, 0, 0);
        this.scene.add(sunLight);

        const ambientLight = new THREE.AmbientLight(
            0x333333
        );

        this.scene.add(ambientLight);
    }

    criarElementosEstaticos() {
        // Textura procedural do Sol
        const largura = 1024;
        const altura = 512;

        const canvas = document.createElement('canvas');
        canvas.width = largura;
        canvas.height = altura;

        const ctx = canvas.getContext('2d');
        const imagem = ctx.createImageData(largura, altura);

        for (let y = 0; y < altura; y++) {
            for (let x = 0; x < largura; x++) {
                const onda =
                    Math.sin(x * 0.035 + Math.sin(y * 0.025) * 3) *
                    Math.cos(y * 0.06 + x * 0.012);

                const ruido = Math.random() * 0.35;
                const intensidade = (onda + 1) * 0.5 + ruido;

                const i = (y * largura + x) * 4;

                imagem.data[i] = 255;
                imagem.data[i + 1] =
                    Math.min(255, 115 + intensidade * 115);
                imagem.data[i + 2] =
                    Math.max(0, 15 + intensidade * 25);
                imagem.data[i + 3] = 255;
            }
        }

        ctx.putImageData(imagem, 0, 0);

        const texturaSolar = new THREE.CanvasTexture(canvas);
        texturaSolar.colorSpace = THREE.SRGBColorSpace;

        const sunGeometry = new THREE.SphereGeometry(
            2, 64, 64
        );

        const sunMaterial = new THREE.MeshBasicMaterial({
            map: texturaSolar
        });

        const sun = new THREE.Mesh(sunGeometry, sunMaterial);
        this.scene.add(sun);

        // Órbita terrestre
        const orbitRadius = 12;

        const orbitPath = new THREE.RingGeometry(
            orbitRadius - 0.05,
            orbitRadius + 0.05,
            128
        );

        const orbitMaterial = new THREE.MeshBasicMaterial({
            color: 0x444444,
            side: THREE.DoubleSide
        });

        const orbit = new THREE.Mesh(orbitPath, orbitMaterial);
        orbit.rotation.x = Math.PI / 2;

        this.scene.add(orbit);
    }

    resize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }

    render() {
        this.renderer.render(this.scene, this.camera);
    }
}