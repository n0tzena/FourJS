import { FourJS } from "./four";
import * as THREE from 'three';
import Card, { CardState } from "../behaviours/card"
import socket from "./socket";

export default class Cards {

    static cardObjects = new Map();
    static cardStates = new Map();

    static RegisterCard(state, object)
    {
        this.cardStates.set(state.id, state)
        this.cardObjects.set(state.id, object)

        object.userData.cardId = state.id;
    }

    static async InstantiateCard()
    {
        const cardURL = "/card.glb";
        const cardGLTF = await FourJS.LoadAsset(cardURL);
            
        const cardObject = cardGLTF.scene;
        const cardState = new CardState({id: crypto.randomUUID()})

        this.RegisterCard(cardState, cardObject);
        
        cardObject.userData = {
            tag: "card",
            frontface: cardObject.children[0].children[0],
            backface: cardObject.children[0].children[1]
        }

        FourJS.behaviourManager.add(new Card(cardObject, cardState));

        this.cardObjects.set(cardState.id, cardObject);
        this.cardStates.set(cardState.id, cardState);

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
    static async ChangeFront(object, url)
    {
        if(object.userData?.frontface != null)
        {
            const textureLoader = new THREE.TextureLoader();
            const texture = await textureLoader.loadAsync(url);

            texture.colorSpace = THREE.SRGBColorSpace;
            texture.repeat.y = -1;
            texture.offset.y = 1;

            object.userData.frontface.material.map = texture;
            object.userData.frontface.material.needsUpdate = true;
        }
    }
    static async ImportDeck(url)
    {
        const response = await fetch(url)
        const deck = await response.json();

        socket.emit("deck:create", deck);
        /*var cards = [];

        for(var entry of deck.entries.mainboard)
        {
            for(let i = 0; i < entry.count; i++)
            {
                const card = await this.InstantiateCard()
                this.ChangeFront(card, entry.card_digest.image_uris.front)

                cards.push(card);
            }
        }
        return cards;*/
    }
    static async ShuffleDeck(cards)
    {
        for (var i = cards.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var temp = cards[i];
            cards[i] = cards[j];
            cards[j] = temp;
        }
    }
    static async InstantiateDeck(cards)
    {
        var cardCount = 0;
        console.log(cards)
        for(var card of cards)
        {
            card.position.z = cardCount * 0.02;
            FourJS.scene.add(card);
            cardCount++;
        }
    }
}
