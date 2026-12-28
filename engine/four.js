import { BehaviourManager } from "./behaviour";
import { MixerManager } from "./animation";
import Input from "./input";
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutlinePass } from "three/addons/postprocessing/OutlinePass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { GlitchPass } from "three/addons/postprocessing/GlitchPass.js";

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
    static composer = null;
    static behaviourManager = null;
    static mixerManager = null;

    static outlinePass = null;
    static glitchPass = null;

    static previousTime = 0;

    static init()
    {
        this.scene = new FourJS.Scene();

        this.renderer = new THREE.WebGLRenderer({antialias: true});
        this.renderer.setPixelRatio(window.devicePixelRatio);


        this.camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

        this.setupComposer();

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

    static setupComposer()
    {
        this.composer = new EffectComposer(this.renderer);
        this.outlinePass = new OutlinePass(new THREE.Vector2(window.innerWidth, window.innerHeight), this.scene, this.camera);

        this.outlinePass.edgeStrength = 3;
        this.outlinePass.edgeGlow = 0;
        this.outlinePass.edgeThickness = 1;
        this.outlinePass.downSampleRatio = 1;

        this.composer.addPass(new RenderPass(this.scene, this.camera));
        this.composer.addPass(this.outlinePass);
        this.composer.addPass(new OutputPass());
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

        // this.renderer.render(this.scene, this.camera);
        this.composer.render();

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