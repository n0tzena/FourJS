import { Behaviour } from "../engine/behaviour.js"

export default class Cubo extends Behaviour {
    constructor(object)
    {
        super(object)
        this.speed = 1
    }
    update(deltaTime)
    {
        this.object.rotation.x += deltaTime;
        this.object.rotation.y += deltaTime / 2;
    }
}