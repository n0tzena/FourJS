export class MixerManager {
    constructor() {
        this.mixers = [];
    }
    add(mixer) {
        this.mixers.push(mixer);
    }
    update(deltaTime) {
        for(var mixer of this.mixers) {
            mixer.update(deltaTime);
        }
    }
}