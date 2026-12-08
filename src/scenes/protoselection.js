import Pentagon from "../combat/pentagon.js";
import SpriteContainer from "../render/spritecontainer.js";
import RotateButton from "../render/filldisplay/rotatebutton.js";
import PentagonSelector from "../selection/dropzones/pentagonselector.js";
import Element from "../utility/element.js";
import EntityManager from "../managers/entitymanager.js";
import TeamLeader from "../combat/teamleader.js";
import HasHealth from "../health/hashealth.js";
import AttackInfo from "../utility/attackinfo.js";
import HealthBar from "../render/filldisplay/healthbar.js";
import DeafultAttack from "../attack/defaultattackhandler.js";
import GameManager from "../managers/gamemanager.js";
import InventoryData from "../selection/logicinventory/inventorydata.js";
import Inventory from "../selection/dropzones/inventory.js";

export default class ProtoSelection extends Phaser.Scene{

    constructor()
    {
        super({key: 'proto'});

    }

    preload()
    {

        this.load.spritesheet('elementIcons', './assets/elements_spritesheet100x100.png', {frameWidth: 100, frameHeight: 100});
	}

    create()
    {
        new GameManager(this)
        new EntityManager(this);

        
        this.bgRect1 = this.add.rectangle( 0, 0, 800, 600, 0x560064, 1).setOrigin(0,0);

        this.invent = new InventoryData(this);
        this.inventoryAct = new Inventory(this, 100, 0, 'start', 0, 'elementIcons', 5, 50);
        this.inventoryAct.addBeast("Apolo", "bleh");
        this.inventoryAct.addBeast("Atlas", "bleh");
        this.inventoryAct.addBeast("AquaBlob", "bleh");
        this.inventoryAct.addBeast("Golem", "bleh");
        this.inventoryAct.addBeast("LavaSlime", "bleh");
        this.inventoryAct.addBeast("LightningSpirit", "bleh");
        this.inventoryAct.showcaseBeasts(0.12,0.4,0.64);


        this.inventRectup = this.add.rectangle( 0, 0, 800, 320, 0x560064, 1).setOrigin(0,0);
        this.inventRectup = this.add.rectangle( 0, 580, 800, 570, 0x560064, 1).setOrigin(0,0);

        this.leader1 = new TeamLeader(
                    true,
                    new HasHealth(50, 0, Element.types.NEUTRAL),
                    new DeafultAttack(new AttackInfo(0, AttackInfo.attackTypes.NORMAL,  Element.types.NEUTRAL), 5000),
                    new SpriteContainer(this, -0.2, 0, 0.8, 'puff', 0),
                    new HealthBar(this, -15, 100, 'healthbarBG', 0, 'healthbarFILL', 0, 100, 100)
                );
        this.pentagon = new Pentagon(null, null, null, null, null, this.leader1,
                        new SpriteContainer(this, 175, 300, 'puff', 0), 
                        new RotateButton(this, -100, 200, 1, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CCW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, false, {textLeftMargin: 40, textRightMargin: 40}),
                        new RotateButton(this, 100, 200, 1, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, true, {textLeftMargin: 40, textRightMargin: 40})
        );

        this.selector = new PentagonSelector(this, 600, 400, 'c3FIRE', 0, this.pentagon, 2);
        this.selector.setScale(0.4);
        //this.inventory = new Inventory(this, 600, 300, 'start', 0, 'elementIcons', 5, 50)
    }

    update(t, dt)
    {
        this.pentagon.update(dt);
    }

}