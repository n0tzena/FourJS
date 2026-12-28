export class Behaviour {
    constructor(object) {
        this.object = object
        this.started = false
        this.enabled = true
    }

    start() {

    }

    update() {

    }
}

export class BehaviourManager {
    constructor() {
        this.behaviours = []
    }

    add(behaviour) {
        this.behaviours.push(behaviour)
    }

    get(object, BehaviourClass) {
        return this.behaviours.find(b => {
            b.object === object && b instanceof BehaviourClass
        })
    }

    update(deltaTime) {
        for(var behaviour of this.behaviours) {
            if(!behaviour.enabled) continue

            if(!behaviour.started)
            {
                behaviour.start()
                behaviour.started = true
            }

            behaviour.update(deltaTime);
        }
    }
}