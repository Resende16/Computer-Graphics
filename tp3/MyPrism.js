import {CGFobject} from '../lib/CGF.js';

export class MyPrism extends CGFobject {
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
    
        for (let slice = 0; slice < this.slices; slice++) {
            let angle = slice * angleStep;
            let nextAngle = ((slice + 1) % this.slices) * angleStep;
    
            let x0 = Math.cos(angle);
            let y0 = Math.sin(angle);
            let x1 = Math.cos(nextAngle);
            let y1 = Math.sin(nextAngle);
    
            // Normais por face (mesma normal para os 4 vértices da face lateral)
            let nx = Math.cos(angle + angleStep / 2);
            let ny = Math.sin(angle + angleStep / 2);
    
            // Vértices da face lateral com duplicação
            let baseIdx = this.vertices.length / 3;
    
            // inferior atual
            this.vertices.push(x0, y0, 0);
            this.normals.push(nx, ny, 0);
    
            // inferior seguinte
            this.vertices.push(x1, y1, 0);
            this.normals.push(nx, ny, 0);
    
            // superior atual
            this.vertices.push(x0, y0, 1);
            this.normals.push(nx, ny, 0);
    
            // superior seguinte
            this.vertices.push(x1, y1, 1);
            this.normals.push(nx, ny, 0);
    
            // Índices (dois triângulos por face lateral)
            this.indices.push(
                baseIdx, baseIdx + 1, baseIdx + 2,
                baseIdx + 1, baseIdx + 3, baseIdx + 2
            );
        }
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }    
}