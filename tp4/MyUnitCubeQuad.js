import {MyQuad} from './MyQuad.js';
import {CGFobject, CGFappearance, CGFtexture} from '../lib/CGF.js';

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene) {
        super(scene);
        this.quad = new MyQuad(scene);
        
        // Inicializar as texturas
        this.initTextures();
    }

    initTextures() {
        // Criar as texturas para cada face do cubo
        this.topTexture = new CGFtexture(this.scene, 'images/mineTop.png');
        this.frontTexture = new CGFtexture(this.scene, 'images/mineSide.png');
        this.rightTexture = new CGFtexture(this.scene, 'images/mineSide.png');
        this.backTexture = new CGFtexture(this.scene, 'images/mineSide.png');
        this.leftTexture = new CGFtexture(this.scene, 'images/mineSide.png');
        this.bottomTexture = new CGFtexture(this.scene, 'images/mineBottom.png');
        
        // Criar o material base
        this.material = new CGFappearance(this.scene);
        this.material.setAmbient(1.0, 1.0, 1.0, 1.0);
        this.material.setDiffuse(0.9, 0.9, 0.9, 1.0);
        this.material.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.material.setShininess(10.0);
        
        // Flag para controlar o filtro de magnificação
        this.useNearestFiltering = true; // Por padrão, usaremos NEAREST para texturas pixelizadas
    }
    
    // Método para definir o tipo de filtro de magnificação
    setMagnificationFilter(useNearest) {
        this.useNearestFiltering = useNearest;
    }
    
    // Aplicar configurações de textura
    applyTextureSettings(texture) {
        // Aplicar filtro de magnificação conforme selecionado
        // Importante: isso deve ser feito APÓS a textura ser vinculada via material.apply()
        if (this.useNearestFiltering) {
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        } else {
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.LINEAR);
        }
    }

    display() {
        // Face da frente
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.5);
        this.material.setTexture(this.frontTexture);
        this.material.apply();
        this.applyTextureSettings(this.frontTexture);
        this.quad.display();
        this.scene.popMatrix();

        // Face de trás
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.material.setTexture(this.backTexture);
        this.material.apply();
        this.applyTextureSettings(this.backTexture);
        this.quad.display();
        this.scene.popMatrix();

        // Face superior
        this.scene.pushMatrix();
        this.scene.translate(0, 0.5, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.material.setTexture(this.topTexture);
        this.material.apply();
        this.applyTextureSettings(this.topTexture);
        this.quad.display();
        this.scene.popMatrix();

        // Face inferior
        this.scene.pushMatrix();
        this.scene.translate(0, -0.5, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.material.setTexture(this.bottomTexture);
        this.material.apply();
        this.applyTextureSettings(this.bottomTexture);
        this.quad.display();
        this.scene.popMatrix();

        // Face direita
        this.scene.pushMatrix();
        this.scene.translate(0.5, 0, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.material.setTexture(this.rightTexture);
        this.material.apply();
        this.applyTextureSettings(this.rightTexture);
        this.quad.display();
        this.scene.popMatrix();

        // Face esquerda
        this.scene.pushMatrix();
        this.scene.translate(-0.5, 0, 0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        this.material.setTexture(this.leftTexture);
        this.material.apply();
        this.applyTextureSettings(this.leftTexture);
        this.quad.display();
        this.scene.popMatrix();
    }
}
