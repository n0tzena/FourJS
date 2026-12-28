import { Behaviour } from '../engine/behaviour.js';

export default class Card extends Behaviour {
    constructor(object) {
        super(object);

        
    }

    start() {
        
    }

    flip() {
        object.setRotationFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(270))
    }

    update(deltaTime) {
        
    }
}