import * as THREE from 'three';

export function criarAmbienteEspacial(scene) {
    // Fundo com nebulosas discretas
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;

    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#020611';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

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

    scene.background = texturaFundo;

    // Campo de estrelas distribuído uniformemente sobre uma esfera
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

    const estrelas = new THREE.Points(
        geometriaEstrelas,
        materialEstrelas
    );

    scene.add(estrelas);

    return estrelas;
}

export function configurarIluminacao(scene) {
    const luzSolar = new THREE.PointLight(
        0xffffff,
        1800,
        100,
        2
    );

    luzSolar.position.set(0, 0, 0);
    scene.add(luzSolar);

    const luzAmbiente = new THREE.AmbientLight(0x333333);
    scene.add(luzAmbiente);
}
