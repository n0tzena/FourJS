import * as THREE from 'three';
import { BehaviourManager } from './engine/behaviour.js';
import Input from './engine/input.js';
import { FourJS } from './engine/four.js';

import Cubo from './behaviours/cube.js';
import Bounce from './behaviours/bounce.js';
import cameraControl from './behaviours/cameraControl.js';

Input.initialize();
FourJS.init();

try {
    FourJS.renderer.setSize( window.innerWidth, window.innerHeight );
    FourJS.renderer.domElement.addEventListener('click', () => { Input.lockMouse() });
    document.body.appendChild( FourJS.renderer.domElement );

    FourJS.camera.position.z = 5;


    const geometry = new THREE.BoxGeometry( 1, 1, 1 );
    const material = new THREE.MeshStandardMaterial( { color: 0x00ff00 } );
    const cube = new THREE.Mesh( geometry, material );
    FourJS.scene.add( cube );

    FourJS.behaviourManager.add(new Cubo(cube))
    //FourJS.behaviourManager.add(new Bounce(cube))
    FourJS.behaviourManager.add(new cameraControl(FourJS.camera))
} catch(e) {
    document.getElementById("error").textContent = e;
}

