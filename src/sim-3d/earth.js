import * as THREE from 'three';
import { DIAS_NO_ANO, EVENTOS } from '../utils/astronomy.js';

export class Terra3D {
    constructor(scene, orbitRadius) {
        this.scene = scene;
        this.orbitRadius = orbitRadius;

        const textureLoader = new THREE.TextureLoader();

        // Texturas da superfície terrestre
        const earthTexture = textureLoader.load(
            '/textures/earth_atmos_2048.jpg'
        );

        earthTexture.colorSpace = THREE.SRGBColorSpace;

        const normalTexture = textureLoader.load(
            '/textures/earth_normal_2048.jpg'
        );

        // Geometria e material da Terra
        const geometry = new THREE.SphereGeometry(0.8, 64, 64);

        const material = new THREE.MeshStandardMaterial({
            map: earthTexture,
            normalMap: normalTexture,
            normalScale: new THREE.Vector2(0.35, 0.35),
            roughness: 0.9
        });

        this.mesh = new THREE.Mesh(geometry, material);

        // Camada de nuvens
        const cloudsTexture = textureLoader.load(
            '/textures/earth_clouds_1024.png'
        );

        const cloudsGeometry = new THREE.SphereGeometry(
            0.808, 64, 64
        );

        const cloudsMaterial = new THREE.MeshStandardMaterial({
            map: cloudsTexture,
            transparent: true,
            opacity: 0.35,
            depthWrite: false
        });

        this.clouds = new THREE.Mesh(
            cloudsGeometry,
            cloudsMaterial
        );

        // Grupo que mantém a inclinação do eixo
        this.group = new THREE.Group();

        this.group.add(this.mesh);
        this.group.add(this.clouds);

        const axialTilt = 23.5 * (Math.PI / 180);
        this.group.rotation.x = -axialTilt;

        this.scene.add(this.group);
    }

    atualizar(dia, rotationSpeed) {
        // Rotação da superfície e das nuvens
        this.mesh.rotation.y += rotationSpeed;
        this.clouds.rotation.y += rotationSpeed * 1.05;

        // Translação orbital
        const anguloOrbita =
            ((dia - EVENTOS.equinocioMarco) / DIAS_NO_ANO)
            * Math.PI * 2;

        this.group.position.x =
            Math.cos(anguloOrbita) * this.orbitRadius;

        this.group.position.z =
            Math.sin(anguloOrbita) * this.orbitRadius;
    }
}