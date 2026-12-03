import * as THREE from 'three';

export function criarElementosEstaticos(scene) {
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

    const geometriaSolar = new THREE.SphereGeometry(2, 64, 64);
    const materialSolar = new THREE.MeshBasicMaterial({
        map: texturaSolar
    });

    const sol = new THREE.Mesh(geometriaSolar, materialSolar);
    scene.add(sol);

    // Órbita terrestre
    const raioOrbita = 12;
    const geometriaOrbita = new THREE.RingGeometry(
        raioOrbita - 0.05,
        raioOrbita + 0.05,
        128
    );

    const materialOrbita = new THREE.MeshBasicMaterial({
        color: 0x444444,
        side: THREE.DoubleSide
    });

    const orbita = new THREE.Mesh(geometriaOrbita, materialOrbita);
    orbita.rotation.x = Math.PI / 2;

    scene.add(orbita);
}
