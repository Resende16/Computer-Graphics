import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyCone } from './MyCone.js';

export class MyFire extends CGFobject {
    constructor(scene) {
        super(scene);
        this.scene = scene;
        this.flames = [];
        this.cone = new MyCone(scene, 12, 1);
        this.isActive = true;

        this.initFlames();
        this.initMaterials();
    }

    initFlames() {
        for (let i = 0; i < 10; i++) {
            this.flames.push({
                position: [
                    Math.random() * 10 - 5,
                    0,
                    Math.random() * 10 - 5
                ],
                size: 1 + Math.random()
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
        console.log("Rendering fire");

        this.scene.pushMatrix();
        this.fireMaterial.apply();

        for (const flame of this.flames) {
            this.scene.pushMatrix();
            this.scene.translate(...flame.position);
            this.scene.scale(flame.size * 0.2, flame.size, flame.size * 0.2);
            this.scene.rotate(-Math.PI / 2, 1, 0, 0);
            this.cone.display();
            this.scene.popMatrix();
        }

        this.scene.popMatrix();
    }

    extinguish() {
        this.isActive = false;
    }
}
