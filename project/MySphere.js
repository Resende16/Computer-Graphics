import { CGFobject } from '../lib/CGF.js';

/**
 * MySphere
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of divisions around the Y axis
 * @param stacks - number of divisions along the Y axis, from the equator to the poles (half-sphere)
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks; // Number of stacks for EACH hemisphere

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const radius = 1.0; // Unit radius
        const phiInc = (2 * Math.PI) / this.slices; // Angle increment around Y
        const thetaInc = Math.PI / (2 * this.stacks); // Angle increment from equator to poles

        // Generate vertices, normals, and texCoords
        for (let j = 0; j <= 2 * this.stacks; j++) { // Iterate through stacks 
            const theta = Math.PI / 2 - j * thetaInc; // Angle from XY plane (equator = pi/2, N pole = pi, S pole = 0)
            const sinTheta = Math.sin(theta);
            const cosTheta = Math.cos(theta);

            for (let i = 0; i <= this.slices; i++) { // Iterate through slices
                const phi = i * phiInc; // Angle around Y axis
                const sinPhi = Math.sin(phi);
                const cosPhi = Math.cos(phi);

                // Vertices
                const x = radius * cosTheta * cosPhi;
                const y = radius * sinTheta;
                const z = radius * cosTheta * sinPhi;
                this.vertices.push(x, y, z);

                // Normals
                this.normals.push(x, y, z);

                // Texture Coordinates
                // S corresponds to longitude (phi), T corresponds to latitude (theta)
                const s = 1 - (i / this.slices); // Horizontal inversion of the texture
                const t = j / (2 * this.stacks);
                this.texCoords.push(s, t);
            }
        }

        // Generate indices
        for (let j = 0; j < 2 * this.stacks; j++) {
            for (let i = 0; i < this.slices; i++) {
                const first = (j * (this.slices + 1)) + i;
                const second = first + this.slices + 1;

                // Define quadrilaterals (two triangles)
                this.indices.push(first, second + 1, second);
                this.indices.push(first, first + 1, second + 1);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
