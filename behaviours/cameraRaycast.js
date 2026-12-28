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
        this.plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
        this.dragging = null;
        this.offset = new THREE.Vector3();
        this.mouseWorldPosition = new THREE.Vector3();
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
                
                if(Input.getKeyDown("KeyE")) FourJS.behaviourManager.get(card, Card)?.flip();
                if(Input.getKeyDown("KeyR")) FourJS.behaviourManager.get(card, Card)?.tap();
                if(Input.getMouseButtonDown(0))
                {
                    if(FourJS.behaviourManager.get(card, Card)?.newCard)
                    {
                        FourJS.behaviourManager.get(card, Card)?.flip();
                    }
                    this.dragging = card;
                    this.offset.subVectors(card.position, intersects[0].point);
                }
            }
        } else {
            FourJS.outlinePass.selectedObjects = [];
        }

        if(Input.getMouseButtonUp(0))
        {
            this.dragging = null;
        }

        if (this.dragging) {
        const point = this.raycaster.ray.intersectPlane(
            this.plane,
            this.mouseWorldPosition
        );

        if (point) {
            this.dragging.position.copy(
                this.mouseWorldPosition.add(this.offset)
            );
        }
    }
    }
}