import { CGFobject } from '../lib/CGF.js';

export class MyCone extends CGFobject {
    constructor(scene, slices = 20, stacks = 1) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        const angleInc = 2 * Math.PI / this.slices;

        // Apex
        this.vertices.push(0, 1, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0);
        const apexIndex = 0;

        // Base ring
        for (let i = 0; i <= this.slices; i++) {
            const angle = i * angleInc;
            const x = Math.cos(angle);
            const z = Math.sin(angle);

            this.vertices.push(x, 0, z);

            // Normal (lateral direction)
            const normal = [x, Math.sqrt(x*x + z*z), z];
            const length = Math.hypot(...normal);
            this.normals.push(normal[0]/length, normal[1]/length, normal[2]/length);

            this.texCoords.push(i / this.slices, 1);
        }

        // Lateral faces
        for (let i = 1; i <= this.slices; i++) {
            this.indices.push(apexIndex, i + 1, i);
        }

        // Base center
        const baseCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0);
        this.normals.push(0, -1, 0);
        this.texCoords.push(0.5, 0.5);

        // Base face
        for (let i = 1; i <= this.slices; i++) {
            const current = i;
            const next = i + 1 > this.slices ? 1 : i + 1;
            this.indices.push(baseCenterIndex, next, current);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}