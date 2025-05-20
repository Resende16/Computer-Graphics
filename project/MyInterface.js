import { CGFinterface, dat } from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);

        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

        // Add Display Controls folder
        const displaysFolder = this.gui.addFolder('Display Controls');
        displaysFolder.add(this.scene, 'displayPlane').name('Show Plane');
        displaysFolder.add(this.scene, 'displayAxis').name('Show Axis');
        displaysFolder.add(this.scene, 'displayTrees').name('Show Trees'); 
        displaysFolder.add(this.scene, 'displayLake').name('Show Lake');
        displaysFolder.add(this.scene, 'displayEarthSphere').name('Earth Sphere');
        displaysFolder.add(this.scene, 'displayHeli').name('Show Helicopter');
        displaysFolder.open();

        const heliFolder = this.gui.addFolder('Helicopter Controls');
        heliFolder.add(this.scene.heli, 'speedFactor', 0.1, 3).name('Speed Factor');
        heliFolder.open();

        const fireFolder = this.gui.addFolder('Fire Controls');
        fireFolder.add(this.scene.fire, 'isActive').name('Fire Active');
        fireFolder.open();

        const treeFolder = this.gui.addFolder('Tree Change Controls');
        treeFolder.add(this.scene.trees[0], 'treeHeight', 10, 30).name('Tree Height').onChange(() => {
            this.scene.trees[0].canopyHeight = this.scene.trees[0].treeHeight * 0.8;
            this.scene.trees[0].numPyramids = this.scene.trees[0].calculatePyramidCount();
        });
        
        treeFolder.addColor(this.scene.trees[0], 'leavesColor').name('Leaves Color').onChange(() => {
            this.scene.trees[0].leavesMaterial.setAmbient(
                this.scene.trees[0].leavesColor[0]*0.5, 
                this.scene.trees[0].leavesColor[1]*0.5, 
                this.scene.trees[0].leavesColor[2]*0.5, 1.0
            );
            this.scene.trees[0].leavesMaterial.setDiffuse(
                this.scene.trees[0].leavesColor[0], 
                this.scene.trees[0].leavesColor[1], 
                this.scene.trees[0].leavesColor[2], 1.0
            );
        });
        
        treeFolder.add(this.scene.trees[0], 'rotationAngle', -0.523, 0.523, 0.01).name('Inclination (rad)');
        
        treeFolder.add(this.scene.trees[0], 'rotationAxis', ['X', 'Z']).name('Rotation Axis');
        
        treeFolder.open();

        this.initKeys();

        return true;
    }

    initKeys() {
        this.scene.gui = this;

        this.processKeyboard = function () { };

        this.activeKeys = {};
    }
    processKeyDown(event) {
        this.activeKeys[event.code] = true;
    };

    processKeyUp(event) {
        this.activeKeys[event.code] = false;
    };

    isKeyPressed(keyCode) {
        return this.activeKeys[keyCode] || false;
    }

}