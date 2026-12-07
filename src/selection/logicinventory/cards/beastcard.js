
import EntityManager from "../../../managers/entitymanager.js";
import SpriteContainer from "../../../render/spritecontainer.js";

export default class BeastCard extends SpriteContainer
{
    #tier

    constructor(scene, x, y, scale, texture, frame, bst, tier){
        
        super(scene, x, y, scale, texture, frame);
        this.#tier = tier;
        this.beast = bst;
        
        this.backcard = new SpriteContainer(scene, 0, 0, Math.sqrt(scale), ("c" + tier + [EntityManager.tags[bst][1]]), null);
        this.backcard.getSprite().setVisible(false);
        this.backcard.getSprite().displayWidth = 0;
        this.add(this.backcard);

        this.backcard.getSprite().setInteractive({ useHandCursor: true});
        this.getSprite().setInteractive({ useHandCursor: true});

        this.backcard.getSprite().on('pointerdown', () =>{
            this.backcard.flipCard(false);
            this.flipCard(true);
        });
        this.getSprite().on('pointerdown', () =>{
            this.flipCard(false);
            this.backcard.flipCard(true);
        });
    }
    
}