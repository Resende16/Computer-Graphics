import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MyPanorama
 * Represents a sky-sphere or panorama background.
 * It uses an inverted sphere with an emissive material, centered on the camera.
 * @constructor
 * @param scene - Reference to MyScene object.
 * @param texture - The CGFtexture object to be applied to the panorama.
 */
export class MyPanorama extends CGFobject {
    constructor(scene, texture) {
        super(scene);
        this.texture = texture;

        // Create an instance of MySphere, ensuring it's inverted (visible from inside)
        this.sphere = new MySphere(this.scene, 50, 50, true); // 50 slices, 50 stacks, inverted=true

        // Create an appearance/material for the panorama
        this.panoramaMaterial = new CGFappearance(this.scene);
        // Set the material to be fully emissive (unaffected by scene lights)
        this.panoramaMaterial.setEmission(1.0, 1.0, 1.0, 1.0);
        // Set other lighting components to zero
        this.panoramaMaterial.setAmbient(0, 0, 0, 1);
        this.panoramaMaterial.setDiffuse(0, 0, 0, 1);
        this.panoramaMaterial.setSpecular(0, 0, 0, 1);
        this.panoramaMaterial.setShininess(10.0);
        this.panoramaMaterial.setTexture(this.texture);
        this.panoramaMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }

    /**
     * Displays the panorama sphere.
     * It centers the sphere on the camera position before drawing.
     */
    display() {
        this.scene.pushMatrix();

        // Translate the panorama sphere to the camera's current position.
        // This ensures the panorama always surrounds the camera, creating an infinite background illusion.
        this.scene.translate(this.scene.camera.position[0], this.scene.camera.position[1], this.scene.camera.position[2]);

        // Apply the emissive material with the panorama texture
        this.panoramaMaterial.apply();
        // Scale the unit sphere to the desired large radius (e.g., 200)
        this.scene.scale(700, 700, 700);

        // Disable Culling for the Panorama sphere so that the inside is visible
        this.scene.gl.disable(this.scene.gl.CULL_FACE);

        // Draw the inverted sphere geometry
        this.sphere.display();

        // Re-enable Culling for other objects
        this.scene.gl.enable(this.scene.gl.CULL_FACE);

        this.scene.popMatrix();

        // Reset the scene's default appearance after drawing the panorama,
        // otherwise the emissive material might affect subsequent objects.
        this.scene.setDefaultAppearance();
    }
} 