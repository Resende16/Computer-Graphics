import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { CGFobject } from '../lib/CGF.js';
import { MyCylinder } from './MyCylinder.js';
import { MySphere } from './MySphere.js';
import { MyCube } from './MyCube.js';
import { MyCone } from './MyCone.js';

export class MyHeli extends CGFobject {
    constructor(scene) {
        super(scene);
        
        this.cabin = new MySphere(this.scene, 16, 8);
        this.body = new MyCylinder(this.scene, 16, 1);
        this.tail = new MyCylinder(this.scene, 8, 1);
        this.mainRotor = new MyCylinder(this.scene, 8, 1);
        this.tailRotor = new MyCube(this.scene);
        this.landingGear = new MyCube(this.scene);
        this.waterBucket = new MyCone(this.scene, 8, 1); 
        
        this.position = [0, 0, 0];
        this.angle = 0;
        this.velocity = [0, 0, 0];
        this.speedFactor = 1.0;
        this.rotorSpeed = 0;
        this.isFlying = true;
        this.bucketAngle = 0;
        this.bucketDirection = 1;
        this.hasWater = false;
        this.waterDropPosition = null;
        this.waterDropTime = 0;
        this.isFilling = false;
        
        this.initMaterials();
    }
    
    initMaterials() {
        this.bodyMaterial = new CGFappearance(this.scene);
        this.bodyMaterial.setAmbient(0.1, 0.1, 0.1, 1.0);
        this.bodyMaterial.setDiffuse(0.7, 0.7, 0.7, 1.0);
        this.bodyMaterial.setSpecular(0.3, 0.3, 0.3, 1.0);
        this.bodyMaterial.setShininess(10.0);
        
        this.cabinMaterial = new CGFappearance(this.scene);
        this.cabinMaterial.setAmbient(0.1, 0.1, 0.3, 0.7);
        this.cabinMaterial.setDiffuse(0.3, 0.3, 0.8, 0.7);
        this.cabinMaterial.setSpecular(0.8, 0.8, 0.8, 0.7);
        this.cabinMaterial.setShininess(120.0);
        
        this.rotorMaterial = new CGFappearance(this.scene);
        this.rotorMaterial.setAmbient(0.3, 0.3, 0.3, 1.0);
        this.rotorMaterial.setDiffuse(0.5, 0.5, 0.5, 1.0);
        this.rotorMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.rotorMaterial.setShininess(10.0);
        
        this.bucketMaterial = new CGFappearance(this.scene);
        this.bucketMaterial.setAmbient(0.8, 0.8, 0.1, 1.0);
        this.bucketMaterial.setDiffuse(0.9, 0.9, 0.1, 1.0);
        this.bucketMaterial.setSpecular(0.5, 0.5, 0.5, 1.0);
        this.bucketMaterial.setShininess(30.0);
        
        this.waterMaterial = new CGFappearance(this.scene);
        this.waterMaterial.setAmbient(0.1, 0.2, 0.8, 0.7);
        this.waterMaterial.setDiffuse(0.2, 0.3, 0.9, 0.7);
        this.waterMaterial.setSpecular(0.8, 0.8, 1.0, 0.7);
        this.waterMaterial.setShininess(120.0);
    }
    
    update(delta_t) {
        this.position[0] += this.velocity[0] * delta_t * this.speedFactor;
        this.position[1] += this.velocity[1] * delta_t * this.speedFactor;
        this.position[2] += this.velocity[2] * delta_t * this.speedFactor;
        
        if (this.isFlying) {
            this.rotorSpeed = Math.min(this.rotorSpeed + 0.1, 10);
        } else {
            this.rotorSpeed = Math.max(this.rotorSpeed - 0.1, 0);
        }
        
        this.bucketAngle += 0.01 * this.bucketDirection * this.speedFactor;
        if (Math.abs(this.bucketAngle) > 0.2) {
            this.bucketDirection *= -1;
        }
        if (this.isFilling && this.position[1] > 0.5) {
            this.position[1] = Math.max(0.5, this.position[1] - 0.5 * delta_t);
        }
        
        if (this.waterDropPosition) {
            this.waterDropTime += delta_t;
            if (this.waterDropTime > 2) { 
                this.waterDropPosition = null;
                this.waterDropTime = 0;
                this.hasWater = false;
            }
        }
    }

    turn(v) {
        this.angle += v * this.speedFactor;
        const speed = Math.sqrt(this.velocity[0]**2 + this.velocity[2]**2);
        this.velocity[0] = speed * Math.sin(this.angle);
        this.velocity[2] = speed * Math.cos(this.angle);
    }

    accelerate(v) {
        const currentSpeed = Math.sqrt(this.velocity[0]**2 + this.velocity[2]**2);
        const newSpeed = Math.max(0, currentSpeed + v * this.speedFactor);
        
        this.velocity[0] = newSpeed * Math.sin(this.angle);
        this.velocity[2] = newSpeed * Math.cos(this.angle);
    }

    ascend() {
        if (!this.isFlying) {
            this.isFlying = true;
            this.velocity[1] = 0.5; 
        } else if (this.position[1] < 10) { 
            this.velocity[1] = 0.5;
        } else {
            this.velocity[1] = 0; 
        }
    }

    descend() {
        if (this.position[1] <= 0.5) { 
            this.isFlying = false;
            this.velocity[1] = 0;
            this.position[1] = 0; 
        } else {
            this.velocity[1] = -0.5; 
        }
    }

    reset() {
        this.position = [0, 0, 0];
        this.angle = 0;
        this.velocity = [0, 0, 0];
        this.isFlying = false;
    }

    setSpeedFactor(factor) {
        this.speedFactor = factor;
    }

    startFilling() {
        console.log("[HELI] startFilling() chamado | isFilling:", this.isFilling, "| hasWater:", this.hasWater);
        if (!this.hasWater && !this.isFilling) {
            this.isFilling = true;
            if (!this.velocity) this.velocity = [0, 0, 0];
            this.velocity[1] = -0.5;
        }
    }

    stopFilling() {
        if (this.isFilling && this.position[1] <= 0.6) {
            this.hasWater = true;
        }
        this.isFilling = false;
    }

    dropWater() {
        if (this.hasWater && this.isFlying) {
            this.waterDropPosition = [...this.position];
            this.hasWater = false;
            return true; 
        }
        return false;
    }

    
    display() {
        this.scene.pushMatrix();

        console.log("Pos:", this.position[1], "| hasWater:", this.hasWater, "| isFilling:", this.isFilling);
        
        this.scene.translate(this.position[0], this.position[1], this.position[2]);
        this.scene.rotate(this.angle, 0, 1, 0);
        
        this.scene.pushMatrix();
        this.scene.scale(3, 1, 1); 
        this.bodyMaterial.apply();
        this.body.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(1.5, 0.7, 0);
        this.scene.scale(1.2, 0.8, 1.2);
        this.cabinMaterial.apply();
        this.cabin.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-2, 0.3, 0);
        this.scene.scale(0.2, 0.2, 3);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.bodyMaterial.apply();
        this.tail.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, 1.5, 0);
        this.scene.scale(4, 0.05, 0.5);
        this.scene.rotate(this.rotorSpeed * Date.now()/100, 0, 1, 0); 
        this.rotorMaterial.apply();
        this.mainRotor.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-3.5, 0.5, 0);
        this.scene.scale(0.5, 0.1, 1);
        this.scene.rotate(this.rotorSpeed * Date.now()/50, 1, 0, 0); 
        this.rotorMaterial.apply();
        this.tailRotor.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(1, -0.5, 0.5);
        this.scene.scale(0.2, 0.5, 0.2);
        this.bodyMaterial.apply();
        this.landingGear.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(1, -0.5, -0.5);
        this.scene.scale(0.2, 0.5, 0.2);
        this.bodyMaterial.apply();
        this.landingGear.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-1, -0.5, 0.5);
        this.scene.scale(0.2, 0.5, 0.2);
        this.bodyMaterial.apply();
        this.landingGear.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(-1, -0.5, -0.5);
        this.scene.scale(0.2, 0.5, 0.2);
        this.bodyMaterial.apply();
        this.landingGear.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, -1.5, 0);
        this.scene.rotate(this.bucketAngle, 0, 0, 1); 
        this.scene.scale(0.5, 1, 0.5);
        this.bucketMaterial.apply();
        this.waterBucket.display();
        this.scene.popMatrix();

        if (!this.waterMaterial) {
            console.error("Water material not initialized!");
            return;
        }

        if (this.hasWater) {
            this.scene.pushMatrix();
            this.scene.translate(0, -1.5, 0);
            this.scene.rotate(this.bucketAngle, 0, 0, 1);
            this.scene.scale(0.5, 1, 0.5);
            
            this.scene.pushMatrix();
            this.scene.translate(0, 0.3, 0);
            this.scene.scale(0.8, 0.5, 0.8);
            this.waterMaterial.apply();
            this.cabin.display(); 
            this.scene.popMatrix();
            
            this.scene.popMatrix();
        }
        
        if (this.waterDropPosition) {
            const progress = this.waterDropTime / 2; 
            const height = 5 * (1 - progress); 
            
            this.scene.pushMatrix();
            this.scene.translate(
                this.waterDropPosition[0],
                this.waterDropPosition[1] - height,
                this.waterDropPosition[2]
            );
            this.scene.scale(1, 2, 1);
            this.waterMaterial.apply();
            this.cabin.display(); 
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }

    moveForward(speed) {
        this.position[0] += speed * Math.sin(this.angle);
        this.position[2] += speed * Math.cos(this.angle);
    }

    moveBackward(speed) {
        this.position[0] -= speed * Math.sin(this.angle);
        this.position[2] -= speed * Math.cos(this.angle);
    }

    turnLeft(angle) {
        this.angle += angle;
    }

    turnRight(angle) {
        this.angle -= angle;
    }

    moveUp(speed) {
        this.position[1] += speed;
    }

    moveDown(speed) {
        this.position[1] = Math.max(0, this.position[1] - speed);
    }
}