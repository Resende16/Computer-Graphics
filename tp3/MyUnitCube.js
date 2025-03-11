
import {CGFobject} from '../lib/CGF.js';
/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
    this.vertices = [
        -0.5, -0.5,  0.5,   // 0
         0.5, -0.5,  0.5,   // 1
         0.5,  0.5,  0.5,   // 2
        -0.5,  0.5,  0.5,   // 3
        -0.5, -0.5, -0.5,   // 4
         0.5, -0.5, -0.5,   // 5
         0.5,  0.5, -0.5,   // 6
        -0.5,  0.5, -0.5    // 7
    ];

    // Since vertices are shared between faces with different orientations,
    // we need to duplicate vertices for each face to have correct normals
    this.vertices = [
        // Front face (z = 0.5)
        -0.5, -0.5,  0.5,   // 0
         0.5, -0.5,  0.5,   // 1
         0.5,  0.5,  0.5,   // 2
        -0.5,  0.5,  0.5,   // 3
        // Back face (z = -0.5)
        -0.5, -0.5, -0.5,   // 4
         0.5, -0.5, -0.5,   // 5
         0.5,  0.5, -0.5,   // 6
        -0.5,  0.5, -0.5,   // 7
        // Top face (y = 0.5)
        -0.5,  0.5,  0.5,   // 8
         0.5,  0.5,  0.5,   // 9
         0.5,  0.5, -0.5,   // 10
        -0.5,  0.5, -0.5,   // 11
        // Bottom face (y = -0.5)
        -0.5, -0.5,  0.5,   // 12
         0.5, -0.5,  0.5,   // 13
         0.5, -0.5, -0.5,   // 14
        -0.5, -0.5, -0.5,   // 15
        // Right face (x = 0.5)
         0.5, -0.5,  0.5,   // 16
         0.5,  0.5,  0.5,   // 17
         0.5,  0.5, -0.5,   // 18
         0.5, -0.5, -0.5,   // 19
        // Left face (x = -0.5)
        -0.5, -0.5,  0.5,   // 20
        -0.5,  0.5,  0.5,   // 21
        -0.5,  0.5, -0.5,   // 22
        -0.5, -0.5, -0.5    // 23
    ];

    // Normals for each vertex
    this.normals = [
        // Front face (z = 0.5)
        0, 0, 1,
        0, 0, 1,
        0, 0, 1,
        0, 0, 1,
        // Back face (z = -0.5)
        0, 0, -1,
        0, 0, -1,
        0, 0, -1,
        0, 0, -1,
        // Top face (y = 0.5)
        0, 1, 0,
        0, 1, 0,
        0, 1, 0,
        0, 1, 0,
        // Bottom face (y = -0.5)
        0, -1, 0,
        0, -1, 0,
        0, -1, 0,
        0, -1, 0,
        // Right face (x = 0.5)
        1, 0, 0,
        1, 0, 0,
        1, 0, 0,
        1, 0, 0,
        // Left face (x = -0.5)
        -1, 0, 0,
        -1, 0, 0,
        -1, 0, 0,
        -1, 0, 0
    ];

    // Update indices to match our new vertex order
    this.indices = [
        // Front face
        0, 1, 2,    2, 3, 0,
        // Back face
        4, 6, 5,    6, 4, 7,
        // Top face
        8, 9, 10,   10, 11, 8,
        // Bottom face
        12, 14, 13, 14, 12, 15,
        // Right face
        16, 19, 18, 18, 17, 16,
        // Left face
        20, 21, 22, 22, 23, 20
    ];

    //will be read in groups of three to draw triangles
    this.primitiveType = this.scene.gl.TRIANGLES;

    this.initGLBuffers();
}
}