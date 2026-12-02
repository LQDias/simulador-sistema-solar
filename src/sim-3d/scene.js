import * as THREE from 'three';

export class Cenario3D {
    constructor(container) {
        this.container = container;
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x050505);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.container.appendChild(this.renderer.domElement);

        this.camera = new THREE.PerspectiveCamera(60, this.container.clientWidth / this.container.clientHeight, 0.1, 1000);
        this.camera.position.set(0, 15, 25);
        this.camera.lookAt(0, 0, 0);

        this.configurarIluminacao();
        this.criarElementosEstaticos();

        window.addEventListener('resize', () => this.resize());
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

        const ambientLight = new THREE.AmbientLight(0x333333);
        this.scene.add(ambientLight);
    }
 
    criarElementosEstaticos() {
        // Criação procedural da textura solar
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

        const sunGeometry = new THREE.SphereGeometry(2, 64, 64);

        const sunMaterial = new THREE.MeshBasicMaterial({
            map: texturaSolar
        });

        const sun = new THREE.Mesh(sunGeometry, sunMaterial);
        this.scene.add(sun);

        // Iluminação emitida pelo Sol
        const sunLight = new THREE.PointLight(0xffffff, 3, 100);
        this.scene.add(sunLight);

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