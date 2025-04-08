import { CGFobject } from '../lib/CGF.js';

/**
 * MySphere
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis, from the equator to the poles (half-sphere)
 * @param invert - boolean to invert faces and normals
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks, invert = false) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.invert = invert;

        this.initBuffers();
    }

    initBuffers() {
        // Initialize arrays to store vertex data
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const radius = 1.0; 
        const phiInc = (2 * Math.PI) / this.slices;
        const thetaInc = Math.PI / (2 * this.stacks);

        for (let j = 0; j <= 2 * this.stacks; j++) {
            const theta = Math.PI / 2 - j * thetaInc; 
            const sinTheta = Math.sin(theta);
            const cosTheta = Math.cos(theta);

            for (let i = 0; i <= this.slices; i++) {
                const phi = i * phiInc;
                const sinPhi = Math.sin(phi);
                const cosPhi = Math.cos(phi);

                const x = radius * cosTheta * cosPhi;
                const y = radius * sinTheta;
                const z = radius * cosTheta * sinPhi;
                this.vertices.push(x, y, z);

                if (this.invert) {
                    this.normals.push(-x, -y, -z);
                } else {
                    this.normals.push(x, y, z);
                }

                const s = 1 - (i / this.slices); 
                const t = j / (2 * this.stacks);
                this.texCoords.push(s, t);
            }
        }

        for (let j = 0; j < 2 * this.stacks; j++) {
            for (let i = 0; i < this.slices; i++) {
                const first = (j * (this.slices + 1)) + i;
                const second = first + this.slices + 1;

                if (this.invert) {
                    this.indices.push(first, second, second + 1);
                    this.indices.push(first, second + 1, first + 1);
                } else {
                    this.indices.push(first, second + 1, second);
                    this.indices.push(first, first + 1, second + 1);
                }
            }
        }

        // Set primitive type to TRIANGLES
        this.primitiveType = this.scene.gl.TRIANGLES;
        // Initialize WebGL buffers with the generated data
        this.initGLBuffers();
    }
}
