import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyCylinder } from './MyCylinder.js';
import { MyCone } from './MyCone.js';


export class MyTree extends CGFobject {
    constructor(scene, trunkRadius = 0.5, trunkHeight = 2, treeHeight = 10, leavesColor = [0.0, 80, 0.0], rotationAngle = 0, rotationAxis = 'X') {
        super(scene);
        
        this.trunkRadius = trunkRadius;
        this.trunkHeight = trunkHeight;
        this.treeHeight = treeHeight;
        this.canopyHeight = this.treeHeight * 0.8; 
        this.numPyramids = 3; 
        
        
        this.leavesColor = leavesColor;
        
        
        this.rotationAngle = rotationAngle * Math.PI / 180; 
        this.rotationAxis = rotationAxis;
        
        
        this.trunk = new MyCylinder(this.scene, 60, 15); 
        this.cone = new MyCone(this.scene, 120, 36); 
        
        
        this.initMaterials();
    }
    
    
    
    initMaterials() {
        // Trunk material 
        this.trunkMaterial = new CGFappearance(this.scene);
        this.trunkMaterial.setAmbient(0.4, 0.2, 0.0, 1.0);
        this.trunkMaterial.setDiffuse(0.6, 0.3, 0.1, 1.0);
        this.trunkMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.trunkMaterial.setShininess(5.0);
        
        // Leaves material 
        this.leavesMaterial = new CGFappearance(this.scene);
        const r = this.leavesColor[0] / 255;
        const g = this.leavesColor[1] / 255;
        const b = this.leavesColor[2] / 255;

        this.leavesMaterial.setAmbient(r * 0.5, g * 0.5, b * 0.5, 1.0);
        this.leavesMaterial.setDiffuse(r, g, b, 1.0);

        this.leavesMaterial.setSpecular(0.2, 0.2, 0.2, 1.0);
        this.leavesMaterial.setShininess(10.0);
    }
    
    
    display() {
        this.scene.pushMatrix();
        
        
        if (this.rotationAxis === 'X') {
            this.scene.rotate(this.rotationAngle, 1, 0, 0);
        } else if (this.rotationAxis === 'Z') {
            this.scene.rotate(this.rotationAngle, 0, 0, 1);
        }
        
        // Draw trunk 
        this.scene.pushMatrix();
        this.trunkMaterial.apply();
        this.scene.scale(this.trunkRadius, this.trunkHeight, this.trunkRadius);
        this.trunk.display();
        this.scene.popMatrix();
        
        
        this.leavesMaterial.apply();
        
        const pyramidBaseRadius = this.trunkRadius * 3; 
        const pyramidSpacing = this.canopyHeight / this.numPyramids;
        const pyramidHeight = pyramidSpacing * 1.5; 
        
        for (let i = 0; i < this.numPyramids; i++) {
            const heightPosition = this.trunkHeight + (i * pyramidSpacing);
            const radiusScale = 1.0 - (i / this.numPyramids) * 0.3; 
            
            this.scene.pushMatrix();
            this.scene.translate(0, heightPosition, 0);
            this.scene.scale(pyramidBaseRadius * radiusScale, pyramidHeight, pyramidBaseRadius * radiusScale);
            this.cone.display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }
}