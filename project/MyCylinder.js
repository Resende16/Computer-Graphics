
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
        this.texCoords = [];

        const alphaAng = (2 * Math.PI) / this.slices;
        const stackHeight = 1.0 / this.stacks;

        
        for (let stack = 0; stack <= this.stacks; stack++) {
            const y = stack * stackHeight;
            
            for (let slice = 0; slice <= this.slices; slice++) {
                const angle = slice * alphaAng;
                const x = Math.cos(angle);
                const z = Math.sin(angle);

                
                this.vertices.push(x, y, z);

                
                this.normals.push(x, 0, z);

                
                this.texCoords.push(slice / this.slices, stack / this.stacks);
            }
        }

        
        for (let stack = 0; stack < this.stacks; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const current = stack * (this.slices + 1) + slice;
                const next = current + 1;
                const nextStack = current + this.slices + 1;
                const nextStackNext = nextStack + 1;

                
                this.indices.push(current, nextStack, next);
                this.indices.push(next, nextStack, nextStackNext);
            }
        }

        
        const topCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 1, 0); 
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0.5);

        
        for (let slice = 0; slice < this.slices; slice++) {
            const topIndex = this.stacks * (this.slices + 1) + slice;
            const nextTopIndex = topIndex + 1;
            this.indices.push(topCenterIndex, nextTopIndex, topIndex);
        }

        
        const bottomCenterIndex = this.vertices.length / 3;
        this.vertices.push(0, 0, 0); 
        this.normals.push(0, -1, 0);
        this.texCoords.push(0.5, 0.5);

        
        for (let slice = 0; slice < this.slices; slice++) {
            const bottomIndex = slice;
            const nextBottomIndex = slice + 1;
            this.indices.push(bottomCenterIndex, bottomIndex, nextBottomIndex);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}