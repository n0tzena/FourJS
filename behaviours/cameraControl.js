import { Behaviour } from '../engine/behaviour.js';
import Input from '../engine/input.js';

export default class cameraControl extends Behaviour {
    constructor(object) {
        super(object);

        this.speed = 1
        this.cameraPosText = document.getElementById("cameraPos");
        this.cameraRotText = document.getElementById("cameraRot");
    }

    start() {
        
    }

    update(deltaTime) {

        if(Input.getKeyDown("ShiftLeft"))
            this.speed = 2;
        if(Input.getKeyUp("ShiftLeft"))
            this.speed = 1;

        if(Input.getKey("KeyA"))
            this.object.translateX(-deltaTime * this.speed)
        if(Input.getKey("KeyD"))
            this.object.translateX(deltaTime * this.speed)
        if(Input.getKey("KeyW"))
            this.object.translateZ(-deltaTime * this.speed)
        if(Input.getKey("KeyS"))
            this.object.translateZ(deltaTime * this.speed)
        

        const mouse = Input.getMouseDelta();

        console.log({
            shift: Input.getKey("ShiftLeft"),
            mouseX: mouse.x,
            mouseY: mouse.y
        });

        this.object.rotateX(-mouse.y / 1000);
        this.object.rotateY(-mouse.x / 1000);

        this.cameraPosText.textContent = `POS X: ${this.object.position.x.toFixed(2)} Y:${this.object.position.y.toFixed(2)} Z:${this.object.position.z.toFixed(2)}`;
        this.cameraRotText.textContent = `ROT X: ${this.object.rotation.x.toFixed(2)} Y:${this.object.rotation.y.toFixed(2)} Z:${this.object.rotation.z.toFixed(2)}`;
    }
}