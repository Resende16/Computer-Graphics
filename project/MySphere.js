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
        // Initialize arrays to store vertex data
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Define sphere properties
        const radius = 1.0; // Unit radius
        const phiInc = (2 * Math.PI) / this.slices; // Angular increment around Y axis (longitude)
        const thetaInc = Math.PI / (2 * this.stacks); // Angular increment from equator to poles (latitude)

        // Generate vertices, normals, and texture coordinates for each point on the sphere surface
        for (let j = 0; j <= 2 * this.stacks; j++) { // Iterate through latitude stacks (from South Pole to North Pole)
            const theta = Math.PI / 2 - j * thetaInc; // Calculate the latitude angle (theta)
            const sinTheta = Math.sin(theta);
            const cosTheta = Math.cos(theta);

            for (let i = 0; i <= this.slices; i++) { // Iterate through longitude slices
                const phi = i * phiInc; // Calculate the longitude angle (phi)
                const sinPhi = Math.sin(phi);
                const cosPhi = Math.cos(phi);

                // Calculate vertex coordinates using spherical coordinates
                const x = radius * cosTheta * cosPhi;
                const y = radius * sinTheta;
                const z = radius * cosTheta * sinPhi;
                this.vertices.push(x, y, z);

                // Normals for a sphere centered at origin are the same as vertex coordinates (normalized)
                // For a unit sphere, they are identical to the vertex coordinates.
                this.normals.push(x, y, z);

                // Calculate texture coordinates (S, T)
                // S (horizontal) corresponds to longitude (phi), inverted for correct mapping
                const s = 1 - (i / this.slices);
                // T (vertical) corresponds to latitude (theta)
                const t = j / (2 * this.stacks);
                this.texCoords.push(s, t);
            }
        }

        // Generate indices to form triangles connecting the vertices
        for (let j = 0; j < 2 * this.stacks; j++) { // Iterate through stack layers
            for (let i = 0; i < this.slices; i++) { // Iterate through slices in the current layer
                // Calculate indices of the four vertices forming a quad in the grid
                const first = (j * (this.slices + 1)) + i;      // Top-left vertex of the quad
                const second = first + this.slices + 1;     // Bottom-left vertex of the quad

                // Create two triangles forming the quad
                this.indices.push(first, second + 1, second); // Triangle 1 (first, bottom-right, bottom-left)
                this.indices.push(first, first + 1, second + 1); // Triangle 2 (first, top-right, bottom-right)
            }
        }

        // Set primitive type to TRIANGLES
        this.primitiveType = this.scene.gl.TRIANGLES;
        // Initialize WebGL buffers with the generated data
        this.initGLBuffers();
    }
}
