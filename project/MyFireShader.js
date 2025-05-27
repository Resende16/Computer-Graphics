import { CGFobject, CGFshader } from "../lib/CGF.js";
import { MyCone } from "./MyCone.js";

export class MyFireShader extends CGFobject {
    constructor(scene) {
        super(scene);

        this.scene = scene;
        this.shader = new CGFshader(this.scene.gl, "shaders/fire.vert", "shaders/fire.frag");

        this.isActive = true;

        this.shader.setUniformsValues({ u_time: 0, u_offset: 0 });

        this.cone = new MyCone(scene, 20, 2);
        this.flames = [];
        this.initFlames();
    }

    initFlames() {
        this.flames = [];

        const numFlames = 400;        // número total de cones
        const areaSize = 32;           // largura total do incêndio (8m x 8m)

        for (let i = 0; i < numFlames; i++) {
            const x = (Math.random() - 0.5) * areaSize;
            const z = (Math.random() - 0.5) * areaSize;
            const size = 1.5 + Math.random() * 4; // altura entre 1.5 e 3.5

            this.flames.push({
                position: [x, 0, z],
                size: size
            });
        }
    }

    update(t) {
        this.time = t / 1000.0;
    }

    display() {
        if (!this.isActive) return;

        this.scene.setActiveShader(this.shader);

        for (let flame of this.flames) {
            this.scene.pushMatrix();
            this.scene.translate(...flame.position);
            this.shader.setUniformsValues({
                u_time: this.time,
                u_offset: flame.offset
            });
            this.cone.display();
            this.scene.popMatrix();
        }

        this.scene.setActiveShader(this.scene.defaultShader);
    }
}
