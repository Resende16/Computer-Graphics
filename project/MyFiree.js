import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { CGFobject } from '../lib/CGF.js';

export class MyFire extends CGFobject {
    constructor(scene) {
        super(scene);
        this.flames = [];
        this.initFlames();
        this.initMaterials();
        this.isActive = true;
    }

    initFlames() {
        for (let i = 0; i < 10; i++) {
            this.flames.push({
                position: [Math.random() * 10 - 5, 0, Math.random() * 10 - 5],
                size: 0.5 + Math.random() * 1.5
            });
        }
    }

    initMaterials() {
        this.fireMaterial = new CGFappearance(this.scene);
        this.fireMaterial.setAmbient(0.8, 0.3, 0.1, 1.0);
        this.fireMaterial.setDiffuse(0.9, 0.4, 0.1, 1.0);
        this.fireMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.fireMaterial.setShininess(10.0);
    }

    display() {
        if (!this.isActive) return;

        this.scene.pushMatrix();
        this.fireMaterial.apply();
        
        for (const flame of this.flames) {
            this.scene.pushMatrix();
            this.scene.translate(flame.position[0], flame.position[1], flame.position[2]);
            
            this.scene.beginShape(this.scene.gl.TRIANGLES);
            this.scene.vertex(0, 0, 0);
            this.scene.vertex(-flame.size/2, flame.size, 0);
            this.scene.vertex(flame.size/2, flame.size, 0);
            this.scene.endShape();
            
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }

    extinguish() {
        this.isActive = false;
    }
}