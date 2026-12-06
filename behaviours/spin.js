import { Behaviour } from '../engine/behaviour.js';

export default class spin extends Behaviour {
    constructor(object) {
        super(object);

        
    }

    start() {
        
    }

    update(deltaTime) {
        this.object.rotateY(deltaTime);
    }
}