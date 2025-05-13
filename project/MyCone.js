
import { CGFobject } from '../lib/CGF.js';


export class MyCone extends CGFobject {
    constructor(scene, slices, stacks = 1) {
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

        const alphaAng = (2 * Math.PI) / this.slices;
        const stackHeight = 1.0 / this.stacks;

        
        this.vertices.push(0, 1, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0);

        
        const apexIndex = 0;

        
        for (let stack = 0; stack <= this.stacks; stack++) {
            const y = 1 - stack * stackHeight;
            const radius = stack / this.stacks; 

            for (let slice = 0; slice <= this.slices; slice++) {
                const angle = slice * alphaAng;
                const x = radius * Math.cos(angle);
                const z = radius * Math.sin(angle);

                
                this.vertices.push(x, y, z);

                
                if (stack === 0) {
                    this.normals.push(0, 1, 0);
                } else {
                    const nx = Math.cos(angle) * Math.cos(Math.atan(1));
                    const ny = Math.sin(Math.atan(1));
                    const nz = Math.sin(angle) * Math.cos(Math.atan(1));
                    const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
                    this.normals.push(nx / length, ny / length, nz / length);
                }

                
                this.texCoords.push(slice / this.slices, stack / this.stacks);
            }
        }

        
        const verticesPerRing = this.slices + 1;
        
        
        for (let slice = 0; slice < this.slices; slice++) {
            this.indices.push(
                apexIndex,
                1 + slice + 1,
                1 + slice
            );
        }

        
        for (let stack = 1; stack < this.stacks; stack++) {
            const ringStart = 1 + (stack - 1) * verticesPerRing;
            const nextRingStart = ringStart + verticesPerRing;

            for (let slice = 0; slice < this.slices; slice++) {
                const current = ringStart + slice;
                const next = current + 1;
                const nextStack = nextRingStart + slice;
                const nextStackNext = nextStack + 1;

                
                this.indices.push(current, nextStack, next);
                this.indices.push(next, nextStack, nextStackNext);
            }
        }

        
        const bottomCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0); 
        this.normals.push(0, -1, 0);
        this.texCoords.push(0.5, 1);

        
        const bottomRingStart = 1 + (this.stacks - 1) * verticesPerRing;
        for (let slice = 0; slice < this.slices; slice++) {
            const bottomIndex = bottomRingStart + slice;
            const nextBottomIndex = bottomIndex + 1;
            this.indices.push(bottomCenterIndex, bottomIndex, nextBottomIndex);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}