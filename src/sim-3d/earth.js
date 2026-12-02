import * as THREE from 'three';
import { DIAS_NO_ANO, EVENTOS } from '../utils/astronomy.js';

export class Terra3D {
    constructor(scene, orbitRadius) {
        this.scene = scene;
        this.orbitRadius = orbitRadius;

        const textureLoader = new THREE.TextureLoader();

        // Textura da superfície terrestre
        const earthTexture = textureLoader.load(
            '/textures/earth_atmos_2048.jpg'
        );
        earthTexture.colorSpace = THREE.SRGBColorSpace;

        const normalTexture = textureLoader.load(
            '/textures/earth_normal_2048.jpg'
        );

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

        // Atmosfera azul com efeito de brilho nas bordas
        const atmosphereGeometry = new THREE.SphereGeometry(
            0.84, 64, 64
        );

        const atmosphereMaterial = new THREE.ShaderMaterial({
            vertexShader: `
                varying vec3 vNormal;
                varying vec3 vViewPosition;

                void main() {
                    vec4 mvPosition =
                        modelViewMatrix * vec4(position, 1.0);

                    vNormal = normalize(normalMatrix * normal);
                    vViewPosition = -mvPosition.xyz;

                    gl_Position =
                        projectionMatrix * mvPosition;
                }
            `,

            fragmentShader: `
                varying vec3 vNormal;
                varying vec3 vViewPosition;

                void main() {
                    float intensity = pow(
                        max(
                            0.0,
                            0.75 - dot(
                                normalize(vNormal),
                                normalize(vViewPosition)
                            )
                        ),
                        3.0
                    );

                    vec3 atmosphereColor = vec3(
                        0.18,
                        0.48,
                        1.0
                    );

                    gl_FragColor = vec4(
                        atmosphereColor,
                        intensity * 0.65
                    );
                }
            `,

            blending: THREE.AdditiveBlending,
            side: THREE.BackSide,
            transparent: true,
            depthWrite: false
        });

        this.atmosphere = new THREE.Mesh(
            atmosphereGeometry,
            atmosphereMaterial
        );

        // Agrupamento dos elementos da Terra
        this.group = new THREE.Group();

        this.group.add(this.mesh);
        this.group.add(this.clouds);
        this.group.add(this.atmosphere);

        // Inclinação axial de 23,5 graus
        const axialTilt = 23.5 * (Math.PI / 180);
        this.group.rotation.x = -axialTilt;

        this.scene.add(this.group);
    }

    atualizar(dia, rotationSpeed) {
        // Rotação da superfície
        this.mesh.rotation.y += rotationSpeed;

        // Rotação independente das nuvens
        this.clouds.rotation.y += rotationSpeed * 1.05;

        // Movimento orbital
        const anguloOrbita =
            ((dia - EVENTOS.equinocioMarco) / DIAS_NO_ANO)
            * Math.PI * 2;

        this.group.position.x =
            Math.cos(anguloOrbita) * this.orbitRadius;

        this.group.position.z =
            Math.sin(anguloOrbita) * this.orbitRadius;
    }
}