import { MyScene } from "./MyScene.js";
import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture, CGFobject } from "../lib/CGF.js";
import { MyBuilding } from "./MyBuilding.js";


export class MyWindow extends CGFobject {
    constructor(scene, width, height, posX, posY) {
        super(scene);
        this.width = width || 0.5;
        this.height = height || 0.5;
        this.posX = posX || 0;
        this.posY = posY || 0;
        this.isOpen = false;
        
        this.windowAppearance = new CGFappearance(scene);
        this.windowAppearance.setAmbient(0.3, 0.3, 0.3, 1.0);
        this.windowAppearance.setDiffuse(0.7, 0.7, 0.7, 1.0);
        this.windowAppearance.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.windowAppearance.setShininess(100);
        this.windowTexture = new CGFtexture(scene, "images/window.png");
        this.windowAppearance.setTexture(this.windowTexture);
        
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            -this.width/2, -this.height/2, 0,  // 0
            this.width/2, -this.height/2, 0,   // 1
            -this.width/2, this.height/2, 0,   // 2
            this.width/2, this.height/2, 0     // 3
        ];
        
        this.indices = [
            0, 1, 2,
            1, 3, 2
        ];
        
        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];
        
        this.texCoords = [
            0, 1,
            1, 1,
            0, 0,
            1, 0
        ];
        
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    
    display() {
        this.scene.pushMatrix();
        
        this.scene.translate(this.posX, this.posY, 0.05);
        
        this.windowAppearance.apply();
        super.display();
        
        this.scene.popMatrix();
    }
}