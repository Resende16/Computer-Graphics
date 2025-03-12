import { CGFobject } from '../lib/CGF.js';

export class MyCylinder extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];

        const angleStep = (2 * Math.PI) / this.slices;
        const stackStep = 1 / this.stacks;

        // Vertices e normais sem duplicação
        for (let stack = 0; stack <= this.stacks; stack++) {
            let z = stack * stackStep;
            for (let slice = 0; slice < this.slices; slice++) {
                let angle = slice * angleStep;
                let x = Math.cos(angle);
                let y = Math.sin(angle);

                this.vertices.push(x, y, z);
                this.normals.push(x, y, 0); // Normais radiais normalizadas
            }
        }

        // Índices reutilizando os vértices
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                let current = slice + stack * this.slices;
                let next = (slice + 1) % this.slices + stack * this.slices;
                let currentTop = current + this.slices;
                let nextTop = next + this.slices;

                this.indices.push(current, next, currentTop);
                this.indices.push(next, nextTop, currentTop);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}