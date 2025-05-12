import { CGFobject } from '../lib/CGF.js';

/**
 * MySphere
 * Represents a sphere object.
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of divisions around the Y axis (longitude).
 * @param stacks - Number of divisions along the Y axis from equator to pole (latitude per hemisphere).
 * @param invert - (Optional) If true, inverts the faces and normals to make the sphere visible from the inside (default: false).
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks, invert = false) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks; // Stacks per hemisphere
        this.invert = invert; // Flag to determine if faces/normals should be inverted

        this.initBuffers();
    }

    /**
     * Initializes the sphere's buffers (vertices, indices, normals, texture coordinates).
     */
    initBuffers() {
        // Initialize arrays to store vertex data
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Define sphere properties
        const radius = 1.0; // Unit radius for the sphere
        const phiInc = (2 * Math.PI) / this.slices; // Angular increment for longitude slices
        const thetaInc = Math.PI / (2 * this.stacks); // Angular increment for latitude stacks (per hemisphere)

        // Loop through stacks (latitude) from South Pole (j=0) to North Pole (j=2*stacks)
        for (let j = 0; j <= 2 * this.stacks; j++) {
            // Calculate the latitude angle (theta) based on the current stack
            const theta = Math.PI / 2 - j * thetaInc; // theta = PI/2 at equator, 0 at S pole, PI at N pole (relative to XY plane initially)
            const sinTheta = Math.sin(theta);
            const cosTheta = Math.cos(theta);

            // Loop through slices (longitude) for the current stack
            for (let i = 0; i <= this.slices; i++) {
                // Calculate the longitude angle (phi)
                const phi = i * phiInc;
                const sinPhi = Math.sin(phi);
                const cosPhi = Math.cos(phi);

                // Calculate vertex coordinates (x, y, z) using spherical coordinates
                const x = radius * cosTheta * cosPhi;
                const y = radius * sinTheta;
                const z = radius * cosTheta * sinPhi;
                this.vertices.push(x, y, z);

                // Calculate normals
                // For a sphere centered at the origin, the normal is the normalized vector from origin to vertex.
                // For a unit sphere, the normal is the same as the vertex position.
                // If inverting the sphere (for panorama), negate the normal vector.
                if (this.invert) {
                    this.normals.push(-x, -y, -z);
                } else {
                    this.normals.push(x, y, z);
                }

                // Calculate texture coordinates (S, T) or (U, V)
                // S (U) corresponds to longitude. Invert S for standard equirectangular mapping.
                const s = 1 - (i / this.slices);
                // T (V) corresponds to latitude.
                const t = j / (2 * this.stacks);
                this.texCoords.push(s, t);
            }
        }

        // Generate indices to form triangles connecting the vertices
        // Iterate through the grid of quads formed by slices and stacks
        for (let j = 0; j < 2 * this.stacks; j++) {
            for (let i = 0; i < this.slices; i++) {
                // Calculate indices of the four vertices forming a quad
                const first = (j * (this.slices + 1)) + i;      // Top-left vertex of the quad
                const second = first + this.slices + 1;     // Bottom-left vertex of the quad
                // Indices for the other two vertices (top-right, bottom-right) are first+1 and second+1

                // Create two triangles for the quad. Order depends on the invert flag.
                if (this.invert) {
                    // Inverted faces: wind triangles clockwise when viewed from inside
                    this.indices.push(first, second, second + 1); // Triangle 1 (top-left, bottom-left, bottom-right)
                    this.indices.push(first, second + 1, first + 1); // Triangle 2 (top-left, bottom-right, top-right)
                } else {
                    // Standard faces: wind triangles counter-clockwise when viewed from outside
                    this.indices.push(first, second + 1, second); // Triangle 1 (top-left, bottom-right, bottom-left)
                    this.indices.push(first, first + 1, second + 1); // Triangle 2 (top-left, top-right, bottom-right)
                }
            }
        }

        // Set the primitive type to TRIANGLES for rendering
        this.primitiveType = this.scene.gl.TRIANGLES;
        // Initialize WebGL buffers with the generated vertex data
        this.initGLBuffers();
    }
}
