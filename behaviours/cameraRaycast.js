import { Behaviour } from '../engine/behaviour.js';
import * as THREE from 'three';
import Input from '../engine/input.js';
import { FourJS } from '../engine/four.js';
import { OutlinePass } from 'three/examples/jsm/Addons.js';
import Cards from '../engine/cards.js';
import Card from './card.js';

export default class cameraRaycast extends Behaviour {
    constructor(object) {
        super(object);

        this.raycaster = new THREE.Raycaster();
    }

    start() {
        
    }

    update(deltaTime) {
        this.raycaster.setFromCamera(Input.pointer, FourJS.camera)

        const intersects = this.raycaster.intersectObjects(FourJS.scene.children, true);

        if(intersects.length > 0 && Cards.GetCard(intersects[0].object))
        {
            const card = Cards.GetCard(intersects[0].object);

            if(card.userData.tag == "card")
            {
                FourJS.outlinePass.selectedObjects = [card];       
                
                if(Input.getKeyDown("KeyE")) FourJS.behaviourManager.get(card, Card).flip();
            }
        } else {
            FourJS.outlinePass.selectedObjects = [];
        }
    }
}