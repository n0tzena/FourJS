import { Behaviour } from '../engine/behaviour.js';
import * as THREE from 'three';

export default class Card extends Behaviour {
    constructor(object, state) {
        super(object);

        this.state = state;
        this.flipSpeed = 10;

        this.newCard = true;
    }

    start() {

    }

    tap() {
        this.state.tapped = !this.state.tapped;
    }

    flip() {
        this.newCard = false;
        this.state.flipped = !this.state.flipped;
    }

    update(deltaTime) {
        const flipRotation = new THREE.Quaternion()
            .setFromAxisAngle(
                new THREE.Vector3(0, 1, 0),
                THREE.MathUtils.degToRad(this.state.flipped ? 270 : 90)
            );

        const tapRotation = new THREE.Quaternion()
            .setFromAxisAngle(
                new THREE.Vector3(1, 0, 0),
                THREE.MathUtils.degToRad(this.state.tapped ? -45 : 0)
            );

        const rotation = flipRotation.multiply(tapRotation);

        this.object.quaternion.rotateTowards(
            rotation,
            this.flipSpeed * deltaTime
        );
    }
}
export class CardState {
    constructor(options = {}) {
        this.id = options.id;
        this.ownerId = options.ownerId;
        this.controllerId = options.controllerId;
        this.definitionId = options.definitionId;

        this.zone = options.zone ?? "library";

        this.tapped = options.tapped ?? false;
        this.flipped = options.flipped ?? false;

        this.position = options.position ?? {
            x: 0,
            y: 0,
            z: 0
        };
    }
}