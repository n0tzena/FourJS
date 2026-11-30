import { Behaviour } from "../behaviour.js"

export default class Cubo extends Behaviour {
    constructor(object)
    {
        super(object)
        this.speed = 1
    }
    update(deltaTime)
    {
        this.object.rotation.x += deltaTime / 1000;
        this.object.rotation.y += deltaTime / 2000;
    }
}