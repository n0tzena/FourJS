import * as THREE from 'three';
import { BehaviourManager } from './engine/behaviour.js';
import Input from './engine/input.js';
import { FourJS } from './engine/four.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import Cards from './engine/cards.js';
import socket from './engine/socket.js';

// behaviours
import Cubo from './behaviours/cube.js';
import Bounce from './behaviours/bounce.js';
import cameraControl from './behaviours/cameraControl.js';
import spin from './behaviours/spin.js';
import cameraRaycast from './behaviours/cameraRaycast.js';

FourJS.init();
Input.init(FourJS.renderer);

try {
    FourJS.renderer.setSize( window.innerWidth, window.innerHeight );
    FourJS.composer.setSize( window.innerWidth, window.innerHeight );
    //FourJS.renderer.domElement.addEventListener('click', () => { Input.lockMouse() });
    document.body.appendChild( FourJS.renderer.domElement );


    socket.on("connect", () => {
        console.log("Conectado ao servidor.");
    });

    socket.on("cards:created", Cards.SyncCards);
    socket.on("game:state", Cards.SyncCards);

    socket.on("deck:error", (message) => {
        console.error(message);
    });

    await Cards.ImportDeck("/deck.json");


    //var deck = ;
    //await Cards.ShuffleDeck(deck);
    //await Cards.InstantiateDeck(deck);

    //FourJS.behaviourManager.add(new spin(card));
    FourJS.behaviourManager.add(new cameraControl(FourJS.camera));
    FourJS.behaviourManager.add(new cameraRaycast(FourJS.camera));

    /* modelo do zed pra testar
    const url = "/galaxy_slayer_zed.glb";
    let mixer;
    var root;

    const gltf = await FourJS.LoadAsset(url);
    root = gltf.scene;
    FourJS.scene.add(root);
    if (gltf.animations && gltf.animations.length > 0) 
    {
        mixer = new THREE.AnimationMixer(root);
        const action = mixer.clipAction(gltf.animations[0]);
        action.play();
        FourJS.mixerManager.add(mixer);
    }
    root.position.y = -0.8;
    FourJS.behaviourManager.add(new spin(root));
    */

    /*
    const geometry = new THREE.BoxGeometry( 1, 1, 1 );
    const material = new THREE.MeshStandardMaterial( { color: 0x00ff00 } );
    const cube = new THREE.Mesh( geometry, material );
    FourJS.scene.add( cube );

    FourJS.behaviourManager.add(new Cubo(cube))
    //FourJS.behaviourManager.add(new Bounce(cube))
    */
} catch(e) {
    document.getElementById("error").textContent = `${e.fileName}\n:${e.lineNumber}\n${e}`;
}

