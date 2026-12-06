import { Behaviour } from "../engine/behaviour.js"

export default class Bounce extends Behaviour {
    constructor(object) {
        super(object)
        this.gravity = 9.8
        this.restitution = 0.75
    }

    start() {
        this.groundY = this.object.position.y
        this.velocityY = 4

        document.getElementById('toggle').addEventListener('click', () => {
            cubo.enabled = !cubo.enabled
            bounce.enabled = !bounce.enabled
        })
    }

    update(deltaTime) {
        const seconds = deltaTime

        this.velocityY -= this.gravity * seconds
        this.object.position.y += this.velocityY * seconds

        if (this.object.position.y <= this.groundY) {
            this.object.position.y = this.groundY
            this.velocityY = -this.velocityY * this.restitution

            if (this.velocityY < 0.5) {
                this.velocityY = 0
            }
        }
    }
    
}
