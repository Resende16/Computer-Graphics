import {CGFobject} from '../lib/CGF.js';
/**
 * MyParallelogram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyParallelogram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [
            0, 0, 0,	//0
            2, 0, 0,	//1
            3, 1, 0,	//3
            1, 1, 0,	//2
        ];

        //Counter-clockwise reference of vertices
        this.indices = [
            // double sided

            // front side - counter-clockwise
            0, 1, 3,
            1, 2, 3,

            // back side - clockwise
            0, 3, 1,
            3, 2, 1,
        ];

		this.texCoords = [
			1, 1,
			0.5, 1,
			0.25, 0.75,
			0.75, 0.75,
			1, 1,
			0.5, 1,
			0.25, 0.75,
			0.75, 0.75,
		]

        // Normais apontando para +X (em direção ao plano OYZ)
        this.normals = [
            0, 0, -1,    // normal do vértice 0 apontando para +X
            0, 0, -1,    // normal do vértice 1 apontando para +X
            0, 0, -1,    // normal do vértice 2 apontando para +X
            0, 0, -1,     // normal do vértice 3 apontando para +X
        ];

        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;

        this.initGLBuffers();
    }
    updateTexCoords(coords) {
		this.texCoords = [...coords];
		this.updateTexCoordsGLBuffers();
	}
}

