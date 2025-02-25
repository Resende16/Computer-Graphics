import { CGFobject } from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
/**
 * MyTriangle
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
        this.scene.setDiffuse(0, 255 / 255, 0, 0)
        this.diamond.display()
        this.scene.popMatrix()
        
        
        //Pink triangle
        this.scene.pushMatrix()
        this.scene.translate(0, -1.44, 0)
        this.scene.rotate(225 * Math.PI / 180, 0, 0, 1)
        this.scene.setDiffuse(255 / 255, 153 / 255, 204 / 255, 0)
        this.triangle.display()
        this.scene.popMatrix()

        //Red Triangle
        this.scene.pushMatrix()
        this.scene.translate(0, 0, 0)
        this.scene.setDiffuse(1, 0, 0, 0)
        this.triangleSmall.display()
        this.scene.popMatrix()

        //Yellow Parallelogram
        this.scene.pushMatrix()
        this.scene.translate(1,2.44, 0)
        this.scene.rotate(Math.PI, 0, 1, 0)
        this.scene.setDiffuse(1, 1, 0, 0)
        this.parallelogram.display()
        this.scene.popMatrix()
        
        
        //Purple Triangle
        this.scene.pushMatrix()
        this.scene.translate(1.03, 3.44, 0)
        this.scene.rotate(Math.PI, 0, 0, 1)
        this.scene.setDiffuse(76 / 255, 0 / 255, 153 / 255, 0)
        this.triangleSmall.display()
        this.scene.popMatrix()
        
        //Orange Triangle
        this.scene.pushMatrix()
        this.scene.translate(0, -1.47, 0)
        this.scene.rotate(Math.PI, 0, 0, 1)
        this.scene.setDiffuse(255 / 255, 128 / 255, 0 / 255, 0)
        this.triangleBig.display()
        this.scene.popMatrix()

        //Blue Triangle
        this.scene.pushMatrix()
        this.scene.translate(0, -5.50, 0)
        this.scene.setDiffuse(0, 0, 1, 0)
        this.triangleBig.display()
        this.scene.popMatrix()

    }


}