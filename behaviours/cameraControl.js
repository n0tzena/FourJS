import { Behaviour } from '../engine/behaviour.js';
import Input from '../engine/input.js';

export default class cameraControl extends Behaviour {
    constructor(object) {
        super(object);

        this.object.rotation.order = "YXZ";
        this.object.position.z = 7;
        this.speed = 10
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
            this.object.translateY(deltaTime * this.speed)
        if(Input.getKey("KeyS"))
            this.object.translateY(-deltaTime * this.speed)
        if(Input.getKey("ShiftLeft"))
            this.object.translateZ(deltaTime * this.speed)
        if(Input.getKey("Space"))
            this.object.translateZ(-deltaTime * this.speed)
    
        const mouse = Input.getMouseDelta();
        const scroll = Input.getMouseScroll();

        this.object.translateZ(scroll * 0.02) 
        
        //this.object.rotation.x -= mouse.y / 1000;
        //this.object.rotation.y -= mouse.x / 1000;

        this.cameraPosText.textContent = `POS X: ${this.object.position.x.toFixed(2)} Y:${this.object.position.y.toFixed(2)} Z:${this.object.position.z.toFixed(2)}`;
        this.cameraRotText.textContent = `ROT X: ${this.object.rotation.x.toFixed(2)} Y:${this.object.rotation.y.toFixed(2)} Z:${this.object.rotation.z.toFixed(2)}`;
        this.raycastText.textContent = `RAYCAST X: ${Input.pointer.x} RAYCAST Y: ${Input.pointer.y}`
    }
}