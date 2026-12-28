import { Behaviour } from '../engine/behaviour.js';
import * as THREE from 'three';

export default class Card extends Behaviour {
    constructor(object) {
        super(object);

        this.targetRotation = new THREE.Quaternion();
        this.flipSpeed = 10;
        this.flipped = false;
    }

    start() {
        this.targetRotation.setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(90))
    }

    flip() {
        if(!this.flipped)
            this.targetRotation.setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(270))
        else this.targetRotation.setFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(90))
        this.flipped = !this.flipped;
    }

    update(deltaTime) {
        this.object.quaternion.rotateTowards(this.targetRotation, this.flipSpeed * deltaTime);
    }
}