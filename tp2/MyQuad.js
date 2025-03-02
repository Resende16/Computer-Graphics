
import {CGFobject} from '../lib/CGF.js';
/**
 * MyQuad
 * @constructor
 * @param scene - Reference to MyScene object
*/

export class MyQuad extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            -0.5, -0.5, 0,  // Bottom left
             0.5, -0.5, 0,  // Bottom right
             0.5,  0.5, 0,  // Top right
            -0.5,  0.5, 0   // Top left
        ];

        this.indices = [
            0, 1, 2,
            2, 3, 0
        ];

        this.normals = [
            0, 0, 1,  // Não consegui sem normais!!
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
