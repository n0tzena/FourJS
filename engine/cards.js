import { FourJS } from "./four";
import * as THREE from 'three';
import Card from "../behaviours/card"

export default class Cards {

    static cards = []

    static async InstantiateCard()
    {
        const cardURL = "/card.glb";
        const cardGLTF = await FourJS.LoadAsset(cardURL);
            
        const cardObject = cardGLTF.scene;
        cardObject.setRotationFromAxisAngle(new THREE.Vector3(0, 1, 0), THREE.MathUtils.degToRad(90))
        
        cardObject.userData = {
            tag: "card"
        }

        FourJS.behaviourManager.add(new Card(cardObject));

        this.cards.push(cardObject);
        return cardObject;
    }
    static GetCard(object)
    {
        let currentObject = object;

        while(currentObject) 
        {
            if(currentObject.userData?.tag == "card")
            {
                return currentObject;                
            }

            currentObject = currentObject.parent;
        }
        return null;
    }
}
