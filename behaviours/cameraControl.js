import { Behaviour } from '../engine/behaviour.js';
import Input from '../engine/input.js';

export default class cameraControl extends Behaviour {
    constructor(object) {
        super(object);

        this.object.rotation.order = "YXZ";
        this.object.position.z = 7;
        this.speed = 2
        this.cameraPosText = document.getElementById("cameraPos");
        this.cameraRotText = document.getElementById("cameraRot");
        this.raycastText = document.getElementById("raycast")
    }

    start() {
        
    }

    update(deltaTime) {

        if(Input.getKey("KeyA"))
            this.object.translateX(-deltaTime * this.speed)
        if(Input.getKey("KeyD"))
            this.object.translateX(deltaTime * this.speed)
        if(Input.getKey("KeyW"))
            this.object.translateZ(-deltaTime * this.speed)
        if(Input.getKey("KeyS"))
            this.object.translateZ(deltaTime * this.speed)
    
        const mouse = Input.getMouseDelta();
        
        // cara tipo essa merda aqui nao funciona direito
        // se nao usar o metodo e alterar a variavel direto
        // nao sei pq, nao tenho a menor ideia, nada explica
        this.object.rotation.x -= mouse.y / 1000;
        this.object.rotation.y -= mouse.x / 1000;

        this.cameraPosText.textContent = `POS X: ${this.object.position.x.toFixed(2)} Y:${this.object.position.y.toFixed(2)} Z:${this.object.position.z.toFixed(2)}`;
        this.cameraRotText.textContent = `ROT X: ${this.object.rotation.x.toFixed(2)} Y:${this.object.rotation.y.toFixed(2)} Z:${this.object.rotation.z.toFixed(2)}`;
        this.raycastText.textContent = `RAYCAST X: ${Input.pointer.x} RAYCAST Y: ${Input.pointer.y}`
    }
}