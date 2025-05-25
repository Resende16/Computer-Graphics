import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./MySphere.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyBuilding } from "./MyBuilding.js";
import { MyTree } from "./MyTree.js"; 
import { MyHeli } from "./MyHeli.js";
import { MyLake } from "./MyLake.js";
import { MyFire } from "./MyFiree.js";
import { MyCone } from "./MyCone.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    this.gl.clearColor(0, 0, 0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    this.setUpdatePeriod(50);
    
    this.displayPlane = true;
    this.displayAxis = false;
    this.displayEarthSphere = false;
    this.displayTrees = true; 
    this.displayLake = true; 
    this.fireStation = new MyBuilding(this, 3, 2);
    this.displayHeli = true;

    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);
    this.testSphere = new MySphere(this, 32, 16); 
    this.heli = new MyHeli(this);
    this.lake = new MyLake(this);
    this.fire = new MyFire(this);
    this.firePosition = [30, 0, 30];

    this.heliControls = {
        forward: false,
        backward: false,
        left: false,
        right: false,
        ascend: false,
        descend: false
    };

    this.panoramaTexture = new CGFtexture(this, "images/panorama.png");
    this.panorama = new MyPanorama(this, this.panoramaTexture);

    this.grassAppearance = new CGFappearance(this);
    this.grassAppearance.setAmbient(0.8, 0.8, 0.8, 1.0); 
    this.grassAppearance.setDiffuse(0.9, 0.9, 0.9, 1.0); 
    this.grassAppearance.setSpecular(0.1, 0.1, 0.1, 1.0); 
    this.grassAppearance.setShininess(10.0);
    this.grassTexture = new CGFtexture(this, "images/grass.png");
    this.grassAppearance.setTexture(this.grassTexture);
    this.grassAppearance.setTextureWrap('REPEAT', 'REPEAT'); 

    this.earthAppearance = new CGFappearance(this);
    this.earthAppearance.setAmbient(0.6, 0.6, 0.6, 1.0);
    this.earthAppearance.setDiffuse(0.8, 0.8, 0.8, 1.0);
    this.earthAppearance.setSpecular(0.2, 0.2, 0.2, 1.0);
    this.earthAppearance.setShininess(10.0);
    this.earthTexture = new CGFtexture(this, "images/earth.png");
    this.earthAppearance.setTexture(this.earthTexture);
    this.earthAppearance.setTextureWrap('REPEAT', 'REPEAT');

    this.initTrees();

    this.heli.hasWater = false;
    this.heli.isFilling = false;
  }

  
  initTrees() {
    this.trees = [];
    
    this.trees.push(new MyTree(
      this,                 
      2,                  
      8,                    
      60,                   
      [0.0, 255, 0.0],      
      0,                    
      'X'                   
    ));
    
    this.trees.push(new MyTree(
      this,
      2.0,
      8,
      36,
      [0.0, 255, 0.0],      
      0,                    
      'X'
    ));
    
    this.trees.push(new MyTree(
      this,
      3.2,
      10,
      40,
      [0.0, 255, 0.2],      
      0,                   
      'Z'
    ));
    
    this.trees.push(new MyTree(
      this,
      2.4,
      8,
      32,
      [0.2, 255, 0.0],      
      0,                    
      'X'
    ));
    
    this.trees.push(new MyTree(
      this,
      2.0,
      5,
      20,
      [0.0, 255, 0.0],      
      0,                    
      'X'
    ));
  }

  initLights() {
    this.lights[0].setPosition(200, 200, 200, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      1.0, 
      0.1,
      1000,
      vec3.fromValues(200, 200, 200),
      vec3.fromValues(0, 0, 0)
    );
  }
  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;
    const speed = 5.0;

    var direction = vec3.create();
    vec3.sub(direction, this.camera.target, this.camera.position);
    vec3.normalize(direction, direction);

    if (this.gui.isKeyPressed("KeyW")) {
      text += " W ";
      var moveVectorW = vec3.create();
      vec3.scale(moveVectorW, direction, speed); 
      vec3.add(this.camera.position, this.camera.position, moveVectorW); 
      vec3.add(this.camera.target, this.camera.target, moveVectorW);       
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyS")) {
      text += " S ";
      var moveVectorS = vec3.create();
      vec3.scale(moveVectorS, direction, -speed); 
      vec3.add(this.camera.position, this.camera.position, moveVectorS); 
      vec3.add(this.camera.target, this.camera.target, moveVectorS);    
      keysPressed = true;
    }
    if (keysPressed)
      console.log(text);

    this.heliControls.forward = this.gui.isKeyPressed("KeyW");
    this.heliControls.backward = this.gui.isKeyPressed("KeyS");
    this.heliControls.left = this.gui.isKeyPressed("KeyA");
    this.heliControls.right = this.gui.isKeyPressed("KeyD");


    if (this.gui.isKeyPressed("KeyP")) {
        if (this.heli.isFilling) {
            this.heli.stopFilling();     // termina o modo de recolha
            this.heli.ascend();          // sobe de volta
        }
    }


    if (this.gui.isKeyPressed("KeyL")) {
        const lakePos = this.lake.getPosition();
        const heliPos = this.heli.position;
        const dx = heliPos[0] - lakePos[0];
        const dz = heliPos[2] - lakePos[2];
        const distance = Math.sqrt(dx * dx + dz * dz);

        const speedXZ = Math.sqrt(
            Math.pow(this.heli.velocity[0], 2) +
            Math.pow(this.heli.velocity[2], 2)
        );

        const isOverLake = distance < 60;      // margem ligeiramente maior
        const isLowSpeed = speedXZ < 0.5;       // tolerância maior para "parado"

        if (isOverLake && isLowSpeed && !this.heli.hasWater) {
            if (!this.heli.isFilling) console.log("Iniciando recolha de água...");
            this.heli.startFilling();
        }
    }

    if (!this.gui.isKeyPressed("KeyL")) {
        this.heli.stopFilling();
    }
    

    if (this.gui.isKeyPressed("KeyR")) {
        this.heli.reset();
    }

    if (this.gui.isKeyPressed("KeyO")) {
        const firePos = this.firePosition;
        const heliPos = this.heli.position;
        const distance = Math.sqrt(
            Math.pow(heliPos[0] - firePos[0], 2) +
            Math.pow(heliPos[2] - firePos[2], 2)
        );

        const isOverFire = distance < 20;

        if (isOverFire && this.heli.dropWater()) {
            this.fire.extinguish();
            console.log("Fogo apagado!");
        }
    }
    
  }

  update(t) {
      if (this.lastTime === undefined) this.lastTime = t;
      const delta_t = (t - this.lastTime) / 1000; 
      this.lastTime = t;
      
      if (this.heliControls.forward) this.heli.accelerate(0.1);
      if (this.heliControls.backward) this.heli.accelerate(-0.1);
      if (this.heliControls.left) this.heli.turn(0.05);
      if (this.heliControls.right) this.heli.turn(-0.05);
      if (this.heliControls.ascend) this.heli.ascend();
      if (this.heliControls.descend) this.heli.descend();
      
      this.heli.update(delta_t);
      this.checkKeys();

      if (this.heli.waterDropPosition) {
          const waterPos = this.heli.waterDropPosition;

          // verificar se alguma chama está próxima da posição de queda
          for (const flame of this.fire.flames) {
              const dx = waterPos[0] - (this.firePosition[0] + flame.position[0]);
              const dz = waterPos[2] - (this.firePosition[2] + flame.position[2]);
              const distance = Math.sqrt(dx * dx + dz * dz);

              if (distance < 4 && this.heli.waterDropTime > 1.5) {
                  this.fire.extinguish();
                  break;
              }
          }
      }

  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }
  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    this.panorama.display();

    if (this.displayAxis)
        this.axis.display();

    this.setDefaultAppearance();

    if (this.displayPlane) {
        this.grassAppearance.apply();

        this.pushMatrix(); 
        this.scale(400, 1, 400);
        this.rotate(-Math.PI / 2, 1, 0, 0);
        this.plane.display();
        this.popMatrix();
    }

    if (this.displayEarthSphere) {
      this.pushMatrix();
      this.rotate((140 * Math.PI / 180), 0, 1, 0); 
      this.scale(10, 10, 10);          
      this.earthAppearance.apply();   
      this.testSphere.display();      
      this.popMatrix();
    }

    
    this.pushMatrix();
    this.translate(0, 0.5, -100); 
    this.scale(5, 5, 5);
    this.fireStation.display();
    this.popMatrix();
    

    if (this.displayTrees) {
      this.pushMatrix();
      this.translate(30, 0, 30);
      this.trees[0].display();
      this.popMatrix();
      
      this.pushMatrix();
      this.translate(45, 0, 15);
      this.trees[1].display();
      this.popMatrix();
      
      this.pushMatrix();
      this.translate(15, 0, 40);
      this.trees[2].display();
      this.popMatrix();
      
      this.pushMatrix();
      this.translate(20, 0, 20);
      this.trees[3].display();
      this.popMatrix();
      
      this.pushMatrix();
      this.translate(60, 0, 40);
      this.trees[4].display();
      this.popMatrix();
    }

    if (this.displayHeli) {
    this.pushMatrix();
    this.translate(0, 65, -95); 
    this.scale(5, 5, 5);
    this.heli.display();
    this.popMatrix();
    }

    if (this.displayLake) {
    this.pushMatrix();
    this.translate(...this.lake.getPosition());
    this.lake.display();
    this.popMatrix();
    }

    this.firePosition = [40, 0, 70]; // ou outro ponto visível
    this.pushMatrix();
    this.translate(...this.firePosition);
    this.fire.display();
    this.popMatrix();


  }
}