import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MyPanorama
 * @constructor
 * @param scene - Reference to MyScene object
 * @param texture - Texture to apply to the panorama sphere
 */
export class MyPanorama extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.texture = texture;

        // Panorama sphere
        this.sphere = new MySphere(this.scene, 50, 50, true);

        // Emissive material for the panorama
        this.panoramaMaterial = new CGFappearance(this.scene);
        this.panoramaMaterial.setEmission(1.0, 1.0, 1.0, 1.0); 
        this.panoramaMaterial.setAmbient(0, 0, 0, 1);          
        this.panoramaMaterial.setDiffuse(0, 0, 0, 1);
        this.panoramaMaterial.setSpecular(0, 0, 0, 1);
        this.panoramaMaterial.setShininess(10.0);
        this.panoramaMaterial.setTexture(this.texture);
        this.panoramaMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    display() {
        this.scene.pushMatrix();

        this.scene.translate(this.scene.camera.position[0], this.scene.camera.position[1], this.scene.camera.position[2]);

        this.panoramaMaterial.apply();
        this.scene.scale(200, 200, 200); 

        this.sphere.display();

        this.scene.popMatrix();

        this.scene.setDefaultAppearance();
    }
} 