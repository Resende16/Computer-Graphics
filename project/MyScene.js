import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFtexture } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./MySphere.js";
import { MyPanorama } from "./MyPanorama.js";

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

    //Background color
    this.gl.clearColor(0, 0, 0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    this.setUpdatePeriod(50);
    
    // Display control
    this.displayPlane = true;
    this.displayAxis = true;

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);
    // Instantiate the test sphere 
    this.testSphere = new MySphere(this, 32, 16); // 32 slices, 16 stacks (standard, non-inverted)


    // Load the equirectangular texture for the panorama
    this.panoramaTexture = new CGFtexture(this, "images/panorama.png");
    // Create the Panorama object, passing the scene and the texture
    this.panorama = new MyPanorama(this, this.panoramaTexture);

    // Create appearance for the plane with grass texture
    this.grassAppearance = new CGFappearance(this);
    this.grassAppearance.setAmbient(0.8, 0.8, 0.8, 1.0); 
    this.grassAppearance.setDiffuse(0.9, 0.9, 0.9, 1.0); 
    this.grassAppearance.setSpecular(0.1, 0.1, 0.1, 1.0); 
    this.grassAppearance.setShininess(10.0);
    this.grassTexture = new CGFtexture(this, "images/grass.png");
    this.grassAppearance.setTexture(this.grassTexture);
    this.grassAppearance.setTextureWrap('REPEAT', 'REPEAT'); 

    // Create appearance for the Earth sphere 
    this.earthAppearance = new CGFappearance(this);
    this.earthAppearance.setAmbient(0.6, 0.6, 0.6, 1.0);
    this.earthAppearance.setDiffuse(0.8, 0.8, 0.8, 1.0);
    this.earthAppearance.setSpecular(0.2, 0.2, 0.2, 1.0);
    this.earthAppearance.setShininess(10.0);
    this.earthTexture = new CGFtexture(this, "images/earth.png");
    this.earthAppearance.setTexture(this.earthTexture);
    this.earthAppearance.setTextureWrap('REPEAT', 'REPEAT');
  }
  initLights() {
    this.lights[0].setPosition(200, 200, 200, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      1.0, //Field of view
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

    // Calculate camera direction vector
    var direction = vec3.create();
    vec3.sub(direction, this.camera.target, this.camera.position);
    vec3.normalize(direction, direction);

    // Check for key codes e.g. in https://keycode.info/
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
  }

  update(t) {
    this.checkKeys();
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }
  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    // Draw Panorama first - acts as background
    this.panorama.display();

    // Draw axis
    if (this.displayAxis)
        this.axis.display();

    this.setDefaultAppearance();

    // Draw plane
    if (this.displayPlane) {
        this.grassAppearance.apply();

        this.pushMatrix(); 
        this.scale(400, 1, 400);
        this.rotate(-Math.PI / 2, 1, 0, 0);
        this.plane.display();
        this.popMatrix();
    }

    // Draw Earth Sphere at origin 
    this.pushMatrix();

    this.rotate((140 * Math.PI / 180), 0, 1, 0); // Rotate for better view of continents

    this.scale(10, 10, 10);          // Scale the unit sphere up
    this.earthAppearance.apply();   // Apply the Earth texture material
    this.testSphere.display();      // Render the sphere geometry
    this.popMatrix();
  }
}
