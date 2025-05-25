import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyCone } from './MyCone.js';

export class MyFire extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.flames = [];
        this.cone = new MyCone(scene, 12, 4);
        this.isActive = true;

        this.initFlames();
        this.initMaterials();
    }

    initFlames() {
        this.flames = [];

        const numFlames = 400;        // número total de cones
        const areaSize = 32;           // largura total do incêndio (8m x 8m)

        for (let i = 0; i < numFlames; i++) {
            const x = (Math.random() - 0.5) * areaSize;
            const z = (Math.random() - 0.5) * areaSize;
            const size = 1.5 + Math.random() * 4; // altura entre 1.5 e 3.5

            this.flames.push({
                position: [x, 0, z],
                size: size
            });
        }
    }

    initMaterials() {
        this.fireMaterial = new CGFappearance(this.scene);
        this.fireMaterial.setAmbient(1.0, 0.4, 0.1, 1.0);
        this.fireMaterial.setDiffuse(1.0, 0.2, 0.0, 1.0);
        this.fireMaterial.setSpecular(0.9, 0.5, 0.3, 1.0);
        this.fireMaterial.setShininess(10.0);
    }

    display() {
        if (!this.isActive) return;

        this.scene.pushMatrix();
        this.fireMaterial.apply();

        for (const flame of this.flames) {
            this.scene.pushMatrix();

            const x = flame.position[0];
            const z = flame.position[2];
            const height = flame.size * 2;

            this.scene.translate(x, 0, z); // centro do cone na vertical
            this.scene.scale(1, height, 1);         // fogo alto e visível
            this.cone.display();

            this.scene.popMatrix();
        }

        this.scene.popMatrix();
    }



    extinguish() {
        this.isActive = false;
    }
}
