import { Behaviour } from '../behaviour.js';
import Input from '../input.js';

export default class cameraControl extends Behaviour {
    constructor(object) {
        super(object);

        
    }

    start() {
        
    }

    update(deltaTime) {
        if(Input.getKey("KeyA"))
            this.object.translateX(-deltaTime / 1000)
        if(Input.getKey("KeyD"))
            this.object.translateX(deltaTime / 1000)
        if(Input.getKey("KeyW"))
            this.object.translateZ(-deltaTime / 1000)
        if(Input.getKey("KeyS"))
            this.object.translateZ(deltaTime / 1000)

        const mouse = Input.getMouseDelta();

        this.object.rotation.x -= mouse.y / 1000;
        this.object.rotation.y -= mouse.x / 1000;
    }
}