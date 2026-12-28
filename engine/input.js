import * as THREE from 'three';

export default class Input {
    static keys = new Set();
    static keysDown = new Set();
    static keysUp = new Set();

    static pointer = new THREE.Vector2();
    static mouseDelta = { x: 0, y: 0 }

    static init(renderer) {
        window.addEventListener('keydown', (event) => {
            if (!Input.keys.has(event.code)) {
                Input.keysDown.add(event.code);
            }

            Input.keys.add(event.code);
            console.log(event.code);
        });

        window.addEventListener('keyup', (event) => {
            Input.keys.delete(event.code);
            Input.keysUp.add(event.code);
        });

        window.addEventListener('blur', () => {
            Input.keys.clear();
            Input.keysDown.clear();
            Input.keysUp.clear();
        });

        document.addEventListener('mousemove', (event) => {
            if(document.pointerLockElement) {
                Input.mouseDelta.x += event.movementX;
                Input.mouseDelta.y += event.movementY; 
            }
        })

        renderer.domElement.addEventListener('pointermove', this.onPointerMove)
    }

    static getKey(key) {
        return Input.keys.has(key);
    }

    static getKeyDown(key) {
        return Input.keysDown.has(key);
    }

    static getKeyUp(key) {
        return Input.keysUp.has(key);
    }

    static getMouseDelta() {
        return {
            x: Input.mouseDelta.x,
            y: Input.mouseDelta.y
        }
    }

    static lockMouse() {
        document.body.requestPointerLock()
    }

    static unlockMouse()
    {
        document.exitPointerLock()
    }

    static onPointerMove(event)
    {
        const rendererRect = event.currentTarget.getBoundingClientRect();

        Input.pointer.x =
            ((event.clientX - rendererRect.left) / rendererRect.width) * 2 - 1;

        Input.pointer.y =
            -((event.clientY - rendererRect.top) / rendererRect.height) * 2 + 1;
    }

    static update() {
        Input.keysDown.clear();
        Input.keysUp.clear();

        Input.mouseDelta.x = 0;
        Input.mouseDelta.y = 0;
    }
}