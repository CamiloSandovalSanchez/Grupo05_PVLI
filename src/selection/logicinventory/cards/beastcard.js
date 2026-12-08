
import EntityManager from "../../../managers/entitymanager.js";
import SpriteContainer from "../../../render/spritecontainer.js";
import DraggableSprite from "../../draggablesprites/draggablesprite.js";
import DraggableBeastCard from "../../draggablesprites/draggablebeastcard.js";

export default class BeastCard extends SpriteContainer
{
    #tier

    constructor(scene, x, y, scale, texture, frame, bst, tier){
        
        super(scene, x, y, scale, 'cdragbound', null);
        console.log(x + " " + y);

        this.#tier = tier;
        this.beast = bst;
        
        this.frontcard = new SpriteContainer(scene, x, y, Math.sqrt(scale), texture, frame);
        this.frontcard.getSprite().setVisible(true);
        this.add(this.frontcard);

        this.backcard = new SpriteContainer(scene, x, y, Math.sqrt(scale), ("c" + tier + [EntityManager.tags[bst][1]]), null);
        this.backcard.getSprite().setVisible(false);
        this.backcard.getSprite().displayWidth = 0;
        this.add(this.backcard);
        
        this.dragbound = new DraggableBeastCard(scene, x, y, Math.sqrt(scale), texture, bst, ("c" + tier + [EntityManager.tags[bst][1]]), tier);
        this.add(this.dragbound);

        this.backcard.getSprite().setInteractive({ useHandCursor: true});
        this.frontcard.getSprite().setInteractive({ useHandCursor: true});

        this.backcard.getSprite().on('pointerdown', () =>{
            this.backcard.flipCard(false);
            this.frontcard.flipCard(true);
        });
        this.frontcard.getSprite().on('pointerdown', () =>{
            this.frontcard.flipCard(false);
            this.backcard.flipCard(true);
        });

        this.dragbound.on('dragstart', () =>{
            this.frontcard.setPosition(this.dragbound.x, this.dragbound.y);
            this.backcard.setPosition(this.dragbound.x, this.dragbound.y);
        });
        this.dragbound.on('drag', () =>{
            this.frontcard.setPosition(this.dragbound.x, this.dragbound.y);
            this.backcard.setPosition(this.dragbound.x, this.dragbound.y);
        });
        this.dragbound.on('dragend', () =>{
            this.frontcard.setPosition(this.dragbound.x, this.dragbound.y);
            this.backcard.setPosition(this.dragbound.x, this.dragbound.y);
        });
    }

    setDraggeable(bool)
    {
        this.dragbound.setVisible(bool);
    }
    
}