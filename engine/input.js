import * as THREE from 'three';

export default class Input {
    static keys = new Set();
    static keysDown = new Set();
    static keysUp = new Set();

    static mouseButtons = new Set();
    static mouseButtonsDown = new Set();
    static mouseButtonsUp = new Set();

    static pointer = new THREE.Vector2();
    static mouseDelta = { x: 0, y: 0 }
    static mouseScroll = 0;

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

        window.addEventListener('wheel', (event) => {
            Input.mouseScroll += event.deltaY;
        });

        renderer.domElement.addEventListener('pointermove', this.onPointerMove)

        renderer.domElement.addEventListener('pointerdown', (event) => {
            if (!Input.mouseButtons.has(event.button)) 
            {
                Input.mouseButtonsDown.add(event.button);
            }

            Input.mouseButtons.add(event.button);
        });

        window.addEventListener('pointerup', (event) => {
            Input.mouseButtons.delete(event.button);
            Input.mouseButtonsUp.add(event.button);
        });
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

    static getMouseButton(button) {
        return Input.mouseButtons.has(button);
    }

    static getMouseButtonDown(button) {
        return Input.mouseButtonsDown.has(button);
    }

    static getMouseButtonUp(button) {
        return Input.mouseButtonsUp.has(button);
    }

    static getMouseDelta() {
        return {
            x: Input.mouseDelta.x,
            y: Input.mouseDelta.y
        }
    }

    static getMouseScroll()
    {
        return Input.mouseScroll;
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

        Input.mouseButtonsDown.clear();
        Input.mouseButtonsUp.clear();

        Input.mouseDelta.x = 0;
        Input.mouseDelta.y = 0;

        Input.mouseScroll = 0;
    }
}