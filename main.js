import * as THREE from 'three';
import { BehaviourManager } from './behaviour.js';
import Input from './input.js';

import Cubo from './behaviours/cube.js';
import Bounce from './behaviours/bounce.js';
import cameraControl from './behaviours/cameraControl.js';

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );
renderer.domElement.addEventListener('click', () => { Input.lockMouse() });

Input.initialize();
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

camera.position.z = 5;

const light = new THREE.HemisphereLight(0xFFFFFF, 0x000000, 5);
scene.add(light);

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const material = new THREE.MeshStandardMaterial( { color: 0x00ff00 } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

const behaviourManager = new BehaviourManager()
const cubo = new Cubo(cube)
const bounce = new Bounce(cube)
bounce.enabled = false

behaviourManager.add(cubo)
behaviourManager.add(bounce)
behaviourManager.add(new cameraControl(camera))

document.getElementById('toggle').addEventListener('click', () => {
    cubo.enabled = !cubo.enabled
    bounce.enabled = !bounce.enabled
})

let previousTime = 0

function update(time) {
    let deltaTime = (time - previousTime) 
    previousTime = time;

    behaviourManager.update(deltaTime)

    renderer.render(scene, camera);

    Input.update()
}
renderer.setAnimationLoop(update);