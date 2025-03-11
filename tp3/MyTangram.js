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

        this.scene.pushMatrix();
        let translationMatrix =  //matriz tranposta relativamente à forma metemática
        [   1, 0, 0, 0,
            0, 1, 0, 0,
            0, 0, 1, 0,
            0, 1.72, 0, 1 //0 é translação em x e 1 é translação em y; 0 é translação em z
        ]
        let angle = Math.PI / 4; // 45 graus em radianos
        let rotationMatrixZ = [
            Math.cos(angle), -Math.sin(angle), 0, 0,
            Math.sin(angle),  Math.cos(angle), 0, 0,
            0,               0,               1, 0,
            0,               0,               0, 1
        ];

        this.scene.multMatrix(translationMatrix)
        this.scene.multMatrix(rotationMatrixZ)
        this.scene.customMaterial.apply();
        this.diamond.display()
        this.scene.popMatrix()
        
        
        //Pink
        this.scene.pushMatrix()
        this.scene.translate(0, -1.44, 0)
        this.scene.rotate(225 * Math.PI / 180, 0, 0, 1)
        this.pinkMaterial.apply()
        this.triangle.display()
        this.scene.popMatrix()

        //Red
        this.scene.pushMatrix()
        this.scene.translate(0, 0, 0)
        this.redMaterial.apply();
        this.triangleSmall.display()
        this.scene.popMatrix()

        //Yellow
        this.scene.pushMatrix()
        this.scene.translate(1,2.44, 0)
        this.yellowMaterial.apply()
        this.scene.rotate(Math.PI, 0, 1, 0)
        this.parallelogram.display()
        this.scene.popMatrix()
        
        
        //Purple
        this.scene.pushMatrix()
        this.scene.translate(1.03, 3.44, 0)
        this.scene.rotate(Math.PI, 0, 0, 1)
        this.purpleMaterial.apply()
        this.triangleSmall.display()
        this.scene.popMatrix()
        
        //Orange
        this.scene.pushMatrix()
        this.scene.translate(0, -1.47, 0)
        this.scene.rotate(Math.PI, 0, 0, 1)
        this.orangeMaterial.apply()
        this.triangleBig.display()
        this.scene.popMatrix()

        //Blue
        this.scene.pushMatrix()
        this.scene.translate(0, -5.50, 0)
        this.blueMaterial.apply()
        this.triangleBig.display()
        this.scene.popMatrix()

    }


}