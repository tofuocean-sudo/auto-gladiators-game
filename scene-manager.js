import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export class SceneManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.battleZones = {
            wasteland: { position: new THREE.Vector3(50, 0, 0), models: [] },
            grassland: { position: new THREE.Vector3(-50, 0, 0), models: [] },
            forest: { position: new THREE.Vector3(0, 0, 50), models: [] },
            lake: { position: new THREE.Vector3(0, 0, -50), models: [] },
            arena: { position: new THREE.Vector3(0, 0, 0), models: [] }
        };
        this.heroModels = [];
        this.currentZone = 'arena';
        
        this.init();
    }

    init() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x87CEEB); // Sky blue
        this.scene.fog = new THREE.Fog(0x87CEEB, 100, 300);

        this.camera = new THREE.PerspectiveCamera(
            45,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 60, 80);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.container.appendChild(this.renderer.domElement);

        this.controls = new OrbitControls(this.camera, this.renderer.domElement);
        this.controls.enableDamping = true;
        this.controls.dampingFactor = 0.05;
        this.controls.maxPolarAngle = Math.PI / 2.2; // Limit looking up
        this.controls.minDistance = 30;
        this.controls.maxDistance = 150;

        this.setupLights();

        this.createEnvironment();

        window.addEventListener('resize', () => this.onWindowResize());

        this.animate();
    }

    setupLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(50, 100, 50);
        dirLight.castShadow = true;
        dirLight.shadow.mapSize.width = 2048;
        dirLight.shadow.mapSize.height = 2048;
        dirLight.shadow.camera.near = 0.5;
        dirLight.shadow.camera.far = 500;
        dirLight.shadow.camera.left = -100;
        dirLight.shadow.camera.right = 100;
        dirLight.shadow.camera.top = 100;
        dirLight.shadow.camera.bottom = -100;
        this.scene.add(dirLight);

        const hemiLight = new THREE.HemisphereLight(0x87CEEB, 0x6B8E23, 0.4);
        this.scene.add(hemiLight);
    }

    createEnvironment() {
        const groundGeometry = new THREE.PlaneGeometry(400, 400);
        const groundMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x6B8E23,
            roughness: 0.8,
            metalness: 0.2
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        this.scene.add(ground);

        this.createArena();

        this.createBattleZone('wasteland', 50, 0, 0);
        this.createBattleZone('grassland', -50, 0, 0);
        this.createBattleZone('forest', 0, 0, 50);
        this.createBattleZone('lake', 0, 0, -50);

        this.createMountains();

        this.createForestScenery();
    }

    createArena() {
        const arenaGroup = new THREE.Group();
        
        const floorGeometry = new THREE.CylinderGeometry(20, 20, 0.5, 32);
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xD2B48C,
            roughness: 0.7
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.position.y = 0.25;
        floor.receiveShadow = true;
        arenaGroup.add(floor);

        const wallSegments = 16;
        const wallRadius = 22;
        for (let i = 0; i < wallSegments; i++) {
            const angle = (i / wallSegments) * Math.PI * 2;
            const x = Math.cos(angle) * wallRadius;
            const z = Math.sin(angle) * wallRadius;
            
            const pillarGeometry = new THREE.BoxGeometry(2, 8, 2);
            const pillarMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x8B7355,
                roughness: 0.9
            });
            const pillar = new THREE.Mesh(pillarGeometry, pillarMaterial);
            pillar.position.set(x, 4, z);
            pillar.castShadow = true;
            pillar.receiveShadow = true;
            arenaGroup.add(pillar);

            if (i % 2 === 0) {
                const archGeometry = new THREE.BoxGeometry(2.5, 1, 2);
                const archMaterial = new THREE.MeshStandardMaterial({ 
                    color: 0xA0826D,
                    roughness: 0.8
                });
                const arch = new THREE.Mesh(archGeometry, archMaterial);
                arch.position.set(x, 8.5, z);
                arch.castShadow = true;
                arenaGroup.add(arch);
            }
        }

        const circleGeometry = new THREE.TorusGeometry(15, 0.3, 16, 32);
        const circleMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xFFD700,
            roughness: 0.3,
            metalness: 0.7
        });
        const circle = new THREE.Mesh(circleGeometry, circleMaterial);
        circle.rotation.x = -Math.PI / 2;
        circle.position.y = 0.6;
        arenaGroup.add(circle);

        this.scene.add(arenaGroup);
        this.battleZones.arena.group = arenaGroup;
    }

    createBattleZone(type, x, y, z) {
        const zone = new THREE.Group();
        zone.position.set(x, y, z);

        const platformWidth = 18;
        const platformDepth = 14;
        
        switch(type) {
            case 'wasteland':
                this.createWasteland(zone, platformWidth, platformDepth);
                break;
            case 'grassland':
                this.createGrassland(zone, platformWidth, platformDepth);
                break;
            case 'forest':
                this.createForestZone(zone, platformWidth, platformDepth);
                break;
            case 'lake':
                this.createLakeZone(zone, platformWidth, platformDepth);
                break;
        }

        this.scene.add(zone);
        this.battleZones[type].group = zone;
    }

    createWasteland(group, width, depth) {
        const floorGeometry = new THREE.BoxGeometry(width, 0.5, depth);
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x8B7355,
            roughness: 0.95
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.receiveShadow = true;
        group.add(floor);

        for (let i = 0; i < 8; i++) {
            const rockSize = 0.5 + Math.random() * 1.5;
            const rockGeometry = new THREE.DodecahedronGeometry(rockSize, 0);
            const rockMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x696969,
                roughness: 0.9
            });
            const rock = new THREE.Mesh(rockGeometry, rockMaterial);
            rock.position.set(
                (Math.random() - 0.5) * width * 0.8,
                rockSize * 0.5,
                (Math.random() - 0.5) * depth * 0.8
            );
            rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
            rock.castShadow = true;
            group.add(rock);
        }
    }

    createGrassland(group, width, depth) {
        const floorGeometry = new THREE.BoxGeometry(width, 0.5, depth);
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x7CFC00,
            roughness: 0.8
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.receiveShadow = true;
        group.add(floor);

        for (let i = 0; i < 20; i++) {
            const tuftGeometry = new THREE.ConeGeometry(0.3, 1, 4);
            const tuftMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x228B22,
                roughness: 0.9
            });
            const tuft = new THREE.Mesh(tuftGeometry, tuftMaterial);
            tuft.position.set(
                (Math.random() - 0.5) * width * 0.9,
                0.5,
                (Math.random() - 0.5) * depth * 0.9
            );
            group.add(tuft);
        }
    }

    createForestZone(group, width, depth) {
        const floorGeometry = new THREE.BoxGeometry(width, 0.5, depth);
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x654321,
            roughness: 0.9
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.receiveShadow = true;
        group.add(floor);

        const treePositions = [
            [-width/2.5, depth/2.5], [width/2.5, depth/2.5],
            [-width/2.5, -depth/2.5], [width/2.5, -depth/2.5],
            [0, depth/2.5], [0, -depth/2.5]
        ];

        treePositions.forEach(([x, z]) => {
            const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.6, 4, 8);
            const trunkMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x8B4513,
                roughness: 0.9
            });
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.set(x, 2, z);
            trunk.castShadow = true;
            group.add(trunk);

            const foliageGeometry = new THREE.ConeGeometry(2, 4, 8);
            const foliageMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x228B22,
                roughness: 0.7
            });
            const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
            foliage.position.set(x, 6, z);
            foliage.castShadow = true;
            group.add(foliage);
        });
    }

    createLakeZone(group, width, depth) {
        const floorGeometry = new THREE.BoxGeometry(width, 0.3, depth);
        const floorMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x4169E1,
            roughness: 0.1,
            metalness: 0.6,
            transparent: true,
            opacity: 0.8
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.receiveShadow = true;
        group.add(floor);

        const borderGeometry = new THREE.BoxGeometry(width + 2, 0.2, depth + 2);
        const borderMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xF4A460,
            roughness: 0.9
        });
        const border = new THREE.Mesh(borderGeometry, borderMaterial);
        border.position.y = -0.3;
        border.receiveShadow = true;
        group.add(border);

        for (let i = 0; i < 5; i++) {
            const rockGeometry = new THREE.SphereGeometry(0.5 + Math.random() * 0.5, 8, 6);
            const rockMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x808080,
                roughness: 0.8
            });
            const rock = new THREE.Mesh(rockGeometry, rockMaterial);
            rock.position.set(
                (Math.random() - 0.5) * width * 0.7,
                0.2,
                (Math.random() - 0.5) * depth * 0.7
            );
            rock.castShadow = true;
            group.add(rock);
        }
    }

    createMountains() {
        const mountainPositions = [
            [80, 0, 80], [-80, 0, 80], [80, 0, -80], [-80, 0, -80],
            [120, 0, 0], [-120, 0, 0], [0, 0, 120], [0, 0, -120]
        ];

        mountainPositions.forEach(([x, y, z]) => {
            const height = 30 + Math.random() * 20;
            const mountainGeometry = new THREE.ConeGeometry(15 + Math.random() * 10, height, 6);
            const mountainMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x696969,
                roughness: 0.9
            });
            const mountain = new THREE.Mesh(mountainGeometry, mountainMaterial);
            mountain.position.set(x, height / 2, z);
            mountain.castShadow = true;
            mountain.receiveShadow = true;
            this.scene.add(mountain);

            const snowGeometry = new THREE.ConeGeometry(8, height * 0.3, 6);
            const snowMaterial = new THREE.MeshStandardMaterial({ 
                color: 0xFFFAFA,
                roughness: 0.5
            });
            const snow = new THREE.Mesh(snowGeometry, snowMaterial);
            snow.position.set(x, height * 0.85, z);
            this.scene.add(snow);
        });
    }

    createForestScenery() {
        for (let i = 0; i < 30; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = 60 + Math.random() * 40;
            const x = Math.cos(angle) * distance;
            const z = Math.sin(angle) * distance;

            if (Math.abs(x) < 30 && Math.abs(z) < 30) continue;

            const trunkGeometry = new THREE.CylinderGeometry(0.8, 1, 6, 8);
            const trunkMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x8B4513,
                roughness: 0.9
            });
            const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
            trunk.position.set(x, 3, z);
            trunk.castShadow = true;
            this.scene.add(trunk);

            const foliageGeometry = new THREE.SphereGeometry(3, 8, 6);
            const foliageMaterial = new THREE.MeshStandardMaterial({ 
                color: 0x228B22,
                roughness: 0.8
            });
            const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
            foliage.position.set(x, 7, z);
            foliage.castShadow = true;
            this.scene.add(foliage);
        }
    }

    createHeroModel(heroData, position, zone = 'arena') {
        const heroGroup = new THREE.Group();

        const bodyGeometry = new THREE.CylinderGeometry(0.8, 1, 3, 8);
        const bodyMaterial = new THREE.MeshStandardMaterial({ 
            color: this.getHeroColor(heroData.role),
            roughness: 0.7
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 1.5;
        body.castShadow = true;
        heroGroup.add(body);

        const headGeometry = new THREE.SphereGeometry(0.6, 16, 16);
        const headMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xFFDBAC,
            roughness: 0.6
        });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 3.5;
        head.castShadow = true;
        heroGroup.add(head);

        const weaponGeometry = this.getWeaponGeometry(heroData.role);
        const weaponMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xC0C0C0,
            roughness: 0.4,
            metalness: 0.8
        });
        const weapon = new THREE.Mesh(weaponGeometry, weaponMaterial);
        weapon.position.set(1.2, 2, 0);
        weapon.castShadow = true;
        heroGroup.add(weapon);

        const zonePos = this.battleZones[zone].position;
        heroGroup.position.set(
            zonePos.x + position.x,
            0,
            zonePos.z + position.z
        );

        heroGroup.userData = {
            heroData: heroData,
            zone: zone
        };

        this.scene.add(heroGroup);
        this.heroModels.push(heroGroup);
        this.battleZones[zone].models.push(heroGroup);

        return heroGroup;
    }

    getHeroColor(role) {
        const colors = {
            'warrior': 0xFF6347,
            'mage': 0x4169E1,
            'assassin': 0x8B008B,
            'tank': 0x2F4F4F,
            'archer': 0x32CD32
        };
        return colors[role?.toLowerCase()] || 0xFFFFFF;
    }

    getWeaponGeometry(role) {
        switch(role?.toLowerCase()) {
            case 'warrior':
                return new THREE.BoxGeometry(0.3, 2, 0.3); // Sword
            case 'mage':
                return new THREE.CylinderGeometry(0.2, 0.2, 2, 8); // Staff
            case 'assassin':
                return new THREE.ConeGeometry(0.2, 1.5, 4); // Dagger
            case 'tank':
                return new THREE.BoxGeometry(1.5, 2, 0.3); // Shield
            case 'archer':
                return new THREE.BoxGeometry(0.2, 2, 0.2); // Bow
            default:
                return new THREE.BoxGeometry(0.3, 2, 0.3);
        }
    }

    moveCameraToZone(zone, smooth = true) {
        const zoneData = this.battleZones[zone];
        if (!zoneData) return;

        const targetPosition = zoneData.position.clone();
        
        if (smooth) {
            this.animateCameraTo(
                targetPosition.x,
                60,
                targetPosition.z + 40
            );
        } else {
            this.camera.position.set(
                targetPosition.x,
                60,
                targetPosition.z + 40
            );
            this.controls.target.set(targetPosition.x, 0, targetPosition.z);
        }

        this.currentZone = zone;
    }

    animateCameraTo(x, y, z, duration = 1500) {
        const startPos = this.camera.position.clone();
        const startTarget = this.controls.target.clone();
        const endPos = new THREE.Vector3(x, y, z);
        const endTarget = new THREE.Vector3(x, 0, z - 40);
        
        const startTime = Date.now();

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const eased = progress < 0.5 
                ? 2 * progress * progress 
                : 1 - Math.pow(-2 * progress + 2, 2) / 2;

            this.camera.position.lerpVectors(startPos, endPos, eased);
            this.controls.target.lerpVectors(startTarget, endTarget, eased);
            this.controls.update();

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }

    clearHeroesInZone(zone) {
        const zoneData = this.battleZones[zone];
        if (!zoneData) return;

        zoneData.models.forEach(model => {
            this.scene.remove(model);
            const index = this.heroModels.indexOf(model);
            if (index > -1) {
                this.heroModels.splice(index, 1);
            }
        });

        zoneData.models = [];
    }

    clearAllHeroes() {
        this.heroModels.forEach(model => {
            this.scene.remove(model);
        });
        this.heroModels = [];
        
        Object.keys(this.battleZones).forEach(zone => {
            this.battleZones[zone].models = [];
        });
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.controls.update();
        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        this.renderer.dispose();
        this.controls.dispose();
        window.removeEventListener('resize', () => this.onWindowResize());
    }
}
