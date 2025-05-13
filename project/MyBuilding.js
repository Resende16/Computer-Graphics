import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture, CGFobject } from "../lib/CGF.js";
import { MyWindow } from "./MyWindow.js";
import { MyCube } from "./MyCube.js";
import { MyPlane } from "./MyPlane.js";


export class MyBuilding extends CGFobject {
    constructor(scene, numFloorsOnSide = 4, windowsPerFloor = 2) {
        super(scene);
        this.scene = scene;
        this.cube = new MyCube(scene);
        this.numFloorsOnSide = numFloorsOnSide;
        this.numFloorsOnCenter = numFloorsOnSide + 1; 
        this.windowsPerFloor = windowsPerFloor;
        this.windows = [];
        
        this.moduleWidth = 10;
        this.moduleDepth = 10;
        this.floorHeight = 3;
        
        this.initMaterials();
        
        this.createStructure();


    }
    
    initMaterials() {
        this.wallAppearance = new CGFappearance(this.scene);
        this.wallAppearance.setAmbient(0.8, 0.8, 0.8, 1.0);
        this.wallAppearance.setDiffuse(0.9, 0.9, 0.9, 1.0);
        this.wallAppearance.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.wallAppearance.setShininess(10);
        this.wallTexture = new CGFtexture(this.scene, "images/wall.png");
        this.wallAppearance.setTexture(this.wallTexture);
        
        this.roofAppearance = new CGFappearance(this.scene);
        this.roofAppearance.setAmbient(0.5, 0.5, 0.5, 1.0);
        this.roofAppearance.setDiffuse(0.7, 0.7, 0.7, 1.0);
        this.roofAppearance.setSpecular(0.2, 0.2, 0.2, 1.0);
        this.roofAppearance.setShininess(5);
        this.roofTexture = new CGFtexture(this.scene, "images/heli.png");
        this.roofAppearance.setTexture(this.roofTexture);
        
        this.signAppearance = new CGFappearance(this.scene);
        this.signAppearance.setAmbient(0.8, 0.8, 0.8, 1.0);
        this.signAppearance.setDiffuse(1, 1, 1, 1);
        this.signAppearance.setSpecular(0.5, 0.5, 0.5, 1.0);
        this.signAppearance.setShininess(10);
        this.signTexture = new CGFtexture(this.scene, "images/door.png");
        this.signAppearance.setTexture(this.signTexture);
    }
    
    createStructure() {
        const windowWidth = 2;
        const windowHeight = 2;
        const windowSpacing = this.moduleWidth / (this.windowsPerFloor + 1);
        
        for (let floor = 0; floor < this.numFloorsOnSide; floor++) {
            for (let w = 0; w < this.windowsPerFloor; w++) {
                const posX = -this.moduleWidth - this.moduleWidth/2 + (w + 1) * windowSpacing;
                const posY = floor * this.floorHeight + this.floorHeight/2;
                
                this.windows.push(new MyWindow(this.scene, windowWidth, windowHeight, posX, posY));
            }
        }
        
        for (let floor = 0; floor < this.numFloorsOnSide; floor++) {
            for (let w = 0; w < this.windowsPerFloor; w++) {
                const posX = this.moduleWidth/2 + (w + 1) * windowSpacing;
                const posY = floor * this.floorHeight + this.floorHeight/2;
                
                this.windows.push(new MyWindow(this.scene, windowWidth, windowHeight, posX, posY));
            }
        }
        
    }
    
    drawLeftModule() {
        this.scene.pushMatrix();
        this.scene.translate(-this.moduleWidth, this.numFloorsOnSide * this.floorHeight / 2, 0);
        this.scene.scale(this.moduleWidth, this.numFloorsOnSide * this.floorHeight, this.moduleDepth);
        this.wallAppearance.apply();
        this.cube.display(); 
        this.scene.popMatrix();
    }
    
    drawCenterModule() {
        this.scene.pushMatrix();
        this.scene.translate(0, this.numFloorsOnCenter * this.floorHeight / 2, 0);
        this.scene.scale(this.moduleWidth, this.numFloorsOnCenter * this.floorHeight, this.moduleDepth);
        this.wallAppearance.apply();
        this.cube.display(); 
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, this.floorHeight, this.moduleDepth/2 + 0.01);
        this.scene.scale(this.moduleWidth * 0.8, this.floorHeight * 0.3, 0.1);
        this.signAppearance.apply();
        this.scene.popMatrix();
    }
    
    drawRightModule() {
        this.scene.pushMatrix();
        this.scene.translate(this.moduleWidth, this.numFloorsOnSide * this.floorHeight / 2, 0);
        this.scene.scale(this.moduleWidth, this.numFloorsOnSide * this.floorHeight, this.moduleDepth);
        this.wallAppearance.apply();
        this.cube.display(); 
        this.scene.popMatrix();
    }
    
    drawHeliport() {
        this.scene.pushMatrix();
        this.scene.translate(0, this.numFloorsOnCenter * this.floorHeight + 0.03, 0);
        this.scene.rotate(-Math.PI/2, 1, 0, 0);
        this.scene.scale(this.moduleWidth, this.moduleDepth, 1);
        this.roofAppearance.apply();
        const heliportPlane = new MyPlane(this.scene, 1);
        heliportPlane.display();
        this.scene.popMatrix();
    }
    
    drawDoor() {
        this.scene.pushMatrix();
        this.scene.translate(0, 2, this.moduleDepth/2 + 0.1);
        this.scene.scale(4, 4, 0.2);
        
        this.signAppearance.apply();
        
        const doorPlane = new MyPlane(this.scene, 1);
        doorPlane.display();
        this.scene.popMatrix();
    }
    
    display() {
        this.drawLeftModule();
        this.drawCenterModule();
        this.drawRightModule();
        this.drawHeliport();
        this.drawDoor();
    
        for (let window of this.windows) {
            this.scene.pushMatrix();
            this.scene.translate(0, 0, this.moduleDepth / 2 + 0.01); 
            window.display();
            this.scene.popMatrix();
        }
    }
}
