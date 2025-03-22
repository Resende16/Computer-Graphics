import { CGFobject, CGFappearance} from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";

/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.diamond = new MyDiamond(this.scene);
        this.triangle = new MyTriangle(this.scene);
        this.triangleBig = new MyTriangleBig(this.scene);
        this.triangleSmall = new MyTriangleSmall(this.scene);
        this.parallelogram = new MyParallelogram(this.scene);
        this.initMaterials();
    }

    initMaterials() {

        // Tangram material
        this.tangramTexture = new CGFappearance(this.scene);
        this.tangramTexture.setAmbient(0.1, 0.1, 0.1, 1.0);
        this.tangramTexture.setDiffuse(0.9, 0.9, 0.9, 1.0);
        this.tangramTexture.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.tangramTexture.setShininess(10.0);
        this.tangramTexture.loadTexture('images/tangram.png');
        this.tangramTexture.setTextureWrap('REPEAT', 'REPEAT');

        // Green material 
        this.greenMaterial = new CGFappearance(this.scene);
        this.greenMaterial.setAmbient(0.0, 0.5, 0.0, 1.0);
        this.greenMaterial.setDiffuse(0.0, 0.7, 0.0, 1.0);
        this.greenMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.greenMaterial.setShininess(100);
    
        // Pink material 
        this.pinkMaterial = new CGFappearance(this.scene);
        this.pinkMaterial.setAmbient(0.6, 0.3, 0.5, 1.0);
        this.pinkMaterial.setDiffuse(1.0, 0.6, 0.8, 1.0);
        this.pinkMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.pinkMaterial.setShininess(100);
    
        // Red material 
        this.redMaterial = new CGFappearance(this.scene);
        this.redMaterial.setAmbient(0.5, 0.0, 0.0, 1.0);
        this.redMaterial.setDiffuse(1.0, 0.0, 0.0, 1.0);
        this.redMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.redMaterial.setShininess(100);
    
        // Yellow material 
        this.yellowMaterial = new CGFappearance(this.scene);
        this.yellowMaterial.setAmbient(0.5, 0.5, 0.0, 1.0);
        this.yellowMaterial.setDiffuse(1.0, 1.0, 0.0, 1.0);
        this.yellowMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.yellowMaterial.setShininess(100);
    
        // Purple material 
        this.purpleMaterial = new CGFappearance(this.scene);
        this.purpleMaterial.setAmbient(0.3, 0.0, 0.5, 1.0);
        this.purpleMaterial.setDiffuse(0.6, 0.0, 1.0, 1.0);
        this.purpleMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.purpleMaterial.setShininess(100);
    
        // Orange material 
        this.orangeMaterial = new CGFappearance(this.scene);
        this.orangeMaterial.setAmbient(0.5, 0.3, 0.0, 1.0);
        this.orangeMaterial.setDiffuse(1.0, 0.5, 0.0, 1.0);
        this.orangeMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.orangeMaterial.setShininess(100);
    
        // Blue material 
        this.blueMaterial = new CGFappearance(this.scene);
        this.blueMaterial.setAmbient(0.0, 0.0, 0.5, 1.0);
        this.blueMaterial.setDiffuse(0.0, 0.0, 1.0, 1.0);
        this.blueMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.blueMaterial.setShininess(100);
        }

        display() {
            this.tangramTexture.apply();  // Apply tangram texture globally
            
            // Diamond (green)
            this.scene.pushMatrix();
            let translationMatrix = [
                1, 0, 0, 0,
                0, 1, 0, 0,
                0, 0, 1, 0,
                0, 1.72, 0, 1
            ];
            let angle = Math.PI / 4; // 45 degrees in radians
            let rotationMatrixZ = [
                Math.cos(angle), -Math.sin(angle), 0, 0,
                Math.sin(angle), Math.cos(angle), 0, 0,
                0, 0, 1, 0,
                0, 0, 0, 1
            ];
        
            this.scene.multMatrix(translationMatrix);
            this.scene.multMatrix(rotationMatrixZ);
            this.diamond.display();
            this.scene.popMatrix();
            
            // Triangle (pink)
            this.scene.pushMatrix();
            this.scene.translate(0, -1.44, 0);
            this.scene.rotate(225 * Math.PI / 180, 0, 0, 1);
            this.triangle.display();
            this.scene.popMatrix();
        
            // Small Triangle (red)
            this.scene.pushMatrix();
            this.triangleSmall.display();
            this.scene.popMatrix();
        
            // Parallelogram (yellow)
            this.scene.pushMatrix();
            this.scene.translate(1, 2.44, 0);
            this.scene.rotate(Math.PI, 0, 1, 0);
            this.parallelogram.display();
            this.scene.popMatrix();
            
            // Small Triangle (purple)
            this.scene.pushMatrix();
            this.scene.translate(1.03, 3.44, 0);
            this.scene.rotate(Math.PI, 0, 0, 1);
            this.triangleSmall.display();
            this.scene.popMatrix();
            
            // Big Triangle (orange)
            this.scene.pushMatrix();
            this.scene.translate(0, -1.47, 0);
            this.scene.rotate(Math.PI, 0, 0, 1);
            this.triangleBig.display();
            this.scene.popMatrix();
        
            // Big Triangle (blue)
            this.scene.pushMatrix();
            this.scene.translate(0, -5.50, 0);
            this.triangleBig.display();
            this.scene.popMatrix();
        }


}