import { BehaviourManager } from "./behaviour";
import { MixerManager } from "./animation";
import Input from "./input";
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

class FourScene extends THREE.Scene {
    constructor() {
        super()

        this.background = new THREE.Color(0x333333);
        this.addDefault();
    }
    addDefault()
    {
        const light = new THREE.HemisphereLight(0xFFFFFF, 0x000000, 5);
        this.add(light);
    }
}

export class FourJS {
    static Scene = FourScene

    static scene = null;
    static camera = null;
    static renderer = null;
    static behaviourManager = null;
    static mixerManager = null;

    static previousTime = 0;

    static init()
    {
        this.scene = new FourJS.Scene();
        this.renderer = new THREE.WebGLRenderer({antialias: true});
        this.camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
        this.behaviourManager = new BehaviourManager();
        this.mixerManager = new MixerManager();

        this.start();
    }

    static start() 
    {
        try {
            this.renderer.setAnimationLoop((time) => this.animate(time));
        } catch (e) {
            document.getElementById("error").textContent = e;
        }
        
    }

    // Método de Update Antigo
    static animate(time)
    {
        let deltaTime = (time - this.previousTime) / 1000;
        this.previousTime = time;
        
        // call update on all behaviours
        this.behaviourManager.update(deltaTime);
        // animate mixers
        this.mixerManager.update(deltaTime);

        this.renderer.render(this.scene, this.camera);

        Input.update()
    }
    static async LoadAsset(url) 
    {
        const gltfLoader = new GLTFLoader();
        return new Promise((resolve, reject) => {
            gltfLoader.load(url, (gltf) => {
                resolve(gltf);
            });
        })
    }
}