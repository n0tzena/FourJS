import { BehaviourManager } from "./behaviour";
import Input from "./input";
import * as THREE from 'three';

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

    static previousTime = 0;

    static init()
    {
        this.scene = new FourJS.Scene();
        this.renderer = new THREE.WebGLRenderer();
        this.camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
        this.behaviourManager = new BehaviourManager();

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
        let deltaTime = (time - this.previousTime) / 1000
        this.previousTime = time;
        
        // call update on all behaviours
        this.behaviourManager.update(deltaTime)

        this.renderer.render(this.scene, this.camera);

        Input.update()
    }
}