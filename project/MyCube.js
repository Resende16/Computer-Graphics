
import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture, CGFobject } from "../lib/CGF.js";
import { MyScene } from "./MyScene.js";
import { MyPlane } from "./MyPlane.js";

export class MyCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            -0.5, -0.5, 0.5,   // 0
            0.5, -0.5, 0.5,    // 1
            0.5, 0.5, 0.5,     // 2
            -0.5, 0.5, 0.5,    // 3
            -0.5, -0.5, -0.5,  // 4
            0.5, -0.5, -0.5,   // 5
            0.5, 0.5, -0.5,    // 6
            -0.5, 0.5, -0.5    // 7
        ];

        this.indices = [
            0, 1, 2,
            0, 2, 3,

            1, 5, 6,
            1, 6, 2,

            5, 4, 7,
            5, 7, 6,

            4, 0, 3,
            4, 3, 7,

            3, 2, 6,
            3, 6, 7,

            4, 5, 1,
            4, 1, 0
        ];

        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,

            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1
        ];

        this.texCoords = [
            0, 1,
            1, 1,
            1, 0,
            0, 0,

            1, 1,
            0, 1,
            0, 0,
            1, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}