import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { CGFobject } from '../lib/CGF.js';
import { MyPlane } from './MyPlane.js';

export class MyLake extends CGFobject {
    constructor(scene) {
        super(scene);
        this.plane = new MyPlane(this.scene, 64);
        this.initMaterials();
    }

    initMaterials() {
        this.waterMaterial = new CGFappearance(this.scene);
        this.waterMaterial.setAmbient(0.1, 0.2, 0.4, 0.7);
        this.waterMaterial.setDiffuse(0.2, 0.4, 0.8, 0.7);
        this.waterMaterial.setSpecular(0.8, 0.8, 1.0, 0.7);
        this.waterMaterial.setShininess(120.0);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.scale(80, 1, 50);
        this.scene.translate(0, 1, 0);
        this.scene.rotate(-Math.PI/2, 1, 0, 0);
        this.waterMaterial.apply();
        this.plane.display();
        this.scene.popMatrix();
    }

    getPosition() {
        return [-120, 0, 120]; 
    }
}