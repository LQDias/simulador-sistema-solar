import * as THREE from 'three';
import {
    configurarIluminacao,
    criarAmbienteEspacial
} from './ambiente.js';
import { criarElementosEstaticos } from './elementos-estaticos.js';

export class Cenario3D {
    constructor(container) {
        this.container = container;
        this.scene = new THREE.Scene();

        criarAmbienteEspacial(this.scene);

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

        configurarIluminacao(this.scene);
        criarElementosEstaticos(this.scene);

        this.handleResize = () => this.resize();
        window.addEventListener('resize', this.handleResize);
    }

    resize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        if (width === 0 || height === 0) {
            return;
        }

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }

    render() {
        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        window.removeEventListener('resize', this.handleResize);

        const texturas = new Set();

        this.scene.traverse(objeto => {
            if (objeto.geometry) {
                objeto.geometry.dispose();
            }

            const materiais = Array.isArray(objeto.material)
                ? objeto.material
                : [objeto.material];

            materiais.forEach(material => {
                if (!material) {
                    return;
                }

                Object.values(material).forEach(valor => {
                    if (valor?.isTexture) {
                        texturas.add(valor);
                    }
                });

                material.dispose();
            });
        });

        if (this.scene.background?.isTexture) {
            texturas.add(this.scene.background);
        }

        texturas.forEach(textura => textura.dispose());

        this.renderer.dispose();

        if (this.renderer.domElement.parentElement === this.container) {
            this.container.removeChild(this.renderer.domElement);
        }
    }
}
