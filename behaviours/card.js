import { Behaviour } from '../engine/behaviour.js';
import * as THREE from 'three';

export default class Card extends Behaviour {
    constructor(object) {
        super(object);

        this.flipSpeed = 10;
        this.flipped = false;
        this.tapped = false;

        this.newCard = true;
    }

    start() {

    }

    tap() {
        this.tapped = !this.tapped;
    }

    flip() {
        this.newCard = false;
        this.flipped = !this.flipped;
    }

    update(deltaTime) {
        const flipRotation = new THREE.Quaternion()
            .setFromAxisAngle(
                new THREE.Vector3(0, 1, 0),
                THREE.MathUtils.degToRad(this.flipped ? 270 : 90)
            );

        const tapRotation = new THREE.Quaternion()
            .setFromAxisAngle(
                new THREE.Vector3(1, 0, 0),
                THREE.MathUtils.degToRad(this.tapped ? -45 : 0)
            );

        const rotation = flipRotation.multiply(tapRotation);

        this.object.quaternion.rotateTowards(
            rotation,
            this.flipSpeed * deltaTime
        );
    }
}