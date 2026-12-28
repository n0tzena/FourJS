
import { FourJS } from "./four";
import * as THREE from "three";
import Card, { CardState } from "../behaviours/card";
import socket from "./socket";

export default class Cards {
    static cardObjects = new Map();
    static cardStates = new Map();

    static cardModel = null;

    static async LoadCardModel() {
        if (!this.cardModel) {
            const gltf = await FourJS.LoadAsset("/card.glb");
            this.cardModel = gltf.scene;
        }

        return this.cardModel;
    }

    static RegisterCard(state, object) {
        this.cardStates.set(state.id, state);
        this.cardObjects.set(state.id, object);

        object.userData.cardId = state.id;
    }

    static async InstantiateCard(cardData) {
        const model = await this.LoadCardModel();

        // Cria uma cópia independente do modelo.
        const cardObject = model.clone(true);

        // Materiais precisam ser independentes para cada carta.
        cardObject.traverse((child) => {
            if (child.isMesh) {
                if (Array.isArray(child.material)) {
                    child.material = child.material.map(material => material.clone());
                } else {
                    child.material = child.material.clone();
                }
            }
        });

        // Recupera as referências dos meshes.
        cardObject.userData = {
            tag: "card",
            cardId: cardData.id,
            frontface: cardObject.children[0].children[0],
            backface: cardObject.children[0].children[1]
        };

        // Usa o estado recebido do servidor.
        const cardState = new CardState(cardData);

        this.RegisterCard(cardState, cardObject);

        // Cria o comportamento visual.
        FourJS.behaviourManager.add(new Card(cardObject, cardState));

        // Aplica a posição recebida.
        cardObject.position.set(
            cardData.position.x,
            cardData.position.y,
            cardData.position.z
        );

        // Aplica a imagem da carta.
        await this.ChangeFront(cardObject, cardData.imageUrl);

        FourJS.scene.add(cardObject);

        return cardObject;
    }

    static async ChangeFront(object, url) {
        if (!object.userData.frontface || !url) return;

        const textureLoader = new THREE.TextureLoader();
        const texture = await textureLoader.loadAsync(url);

        texture.colorSpace = THREE.SRGBColorSpace;
        texture.repeat.y = -1;
        texture.offset.y = 1;

        object.userData.frontface.material.map = texture;
        object.userData.frontface.material.needsUpdate = true;
    }

    static async ImportDeck(url) {
        const response = await fetch(url);
        const deck = await response.json();

        // Envia o JSON inteiro para o servidor.
        socket.emit("deck:create", deck);
    }

    static async InstantiateDeck(cards) {
        for (const cardData of cards) {
            if (this.cardObjects.has(cardData.id)) continue;

            const card = await this.InstantiateCard(cardData);
            FourJS.scene.add(card);
        }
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
    static async SyncCards(cards)
    {
        await Cards.InstantiateDeck(cards);
    }
}
