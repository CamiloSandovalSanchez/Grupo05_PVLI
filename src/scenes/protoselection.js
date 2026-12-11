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
import RivalInfo from "../utility/rivalinfo.js";
import MenuButton from "../render/menubutton.js";

export default class ProtoSelection extends Phaser.Scene{

    constructor()
    {
        super({key: 'proto'});

        this.combatRival;
    }

    preload()
    {

        this.load.spritesheet('elementIcons', './assets/elements_spritesheet100x100.png', {frameWidth: 100, frameHeight: 100});
	}

    create(datos = null)
    {
        new GameManager(this)
        new EntityManager(this);
        this.invent = new InventoryData(this);

        this.datosCombate = datos;
        this.setSceneRival(datos.encuentro.rivalInfo);//INICIALIZA LA VARIABLE DE RIVALINFO
        //this.combatRival = new RivalInfo(this, 1, "T1Enemy3", "Apolo", "BarcoPirata", "LavaSlime", "Atlas", "Sirena");//INICIALIZA LA VARIABLE DE RIVALINFO
        
        this.combatRival.changeSceneForBuild(this);//Cambia la escena donde se crean los containers a esta;
        this.combatRival.buildRivalConfig();//Crea los containers
        for (var i = 0; i < 5; ++i)
            {
                this.combatRival.getBeast(i).getSpriteObj().setVisible(false);
            }
        this.combatRival.getLeader().getSpriteObj().setVisible(false);
        this.invent.getPlayerInfo().changeSceneForBuild(this);//Cambia la escena donde se crean los containers a esta;
        this.invent.getPlayerInfo().buildRivalConfig();//Crea los containers
        for (var i = 0; i < 5; ++i)
            {
                this.invent.getPlayerInfo().getBeast(i).getSpriteObj().setVisible(false);
                this.invent.getPlayerInfo().getBeast(i).getSpriteObj().setPosition(-10000, -10000);
            }
        this.invent.getPlayerInfo().getLeader().getSpriteObj().setVisible(false);
        //console.log(this.combatRival)

        
        this.bgRect1 = this.add.rectangle( 0, 0, 800, 600, 0x560064, 1).setOrigin(0,0);

        this.inventoryAct = new Inventory(this, 100, 0, 'start', 0, 'elementIcons', 5, 50);
        this.inventoryAct.showcaseBeasts(0.12,0.4,0.64);


        this.inventRectup = this.add.rectangle( 0, 0, 800, 320, 0x560064, 1).setOrigin(0,0);
        this.inventRectup = this.add.rectangle( 0, 580, 800, 570, 0x560064, 1).setOrigin(0,0);
        this.add.sprite(0, 0, 'fondoInvent', 0).setOrigin(0,0).setAlpha(0.8);

        this.inventText = new MenuButton("INVENTARIO", this, 0.18, 0.5, 0.25, 0x560064, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});

        


        this.selector = new PentagonSelector(this, 525, 420, 'c3FIRE', 0, 0.28, 0.23, 1);
        this.selector.setScale(0.32);

        let pent = this.add.sprite(this.selector.xObj*800, this.selector.yObj*600, 'pent', 0);
        pent.setScale(0.3);

        this.buttonNextPos = new MenuButton(">>", this, 0.72, 0.95, 0.25, 0x920092, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.buttonNextPos.setFuncionality(
            null, 
            function() {
                var selector = this.scene.getSelectorForButton();
                if (selector.getTargetPosition() < 5) selector.setTargetPosition(selector.getTargetPosition() + 1);
                else selector.setTargetPosition(1); 
                this.scene.getSelectorCounter().setText(" " + selector.getTargetPosition() + " ");
            }
        );

        this.position = new MenuButton(" 1 ", this, 0.655, 0.95, 0.25, 0x920092, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        
        this.buttonPrevPos = new MenuButton("<<", this, 0.59, 0.95, 0.25, 0x920092, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.buttonPrevPos.setFuncionality(
            null, 
            function() {
                var selector = this.scene.getSelectorForButton();
                if (selector.getTargetPosition() > 1) selector.setTargetPosition(selector.getTargetPosition() - 1);
                else selector.setTargetPosition(5); 
                this.scene.getSelectorCounter().setText(" " + selector.getTargetPosition() + " ");
            }
        );
        this.beastSprite = [null, null, null, null, null];
        for (var i = 0; i < 5; ++i)
            {
                let texture = this.invent.getPlayerInfo().getBeast(i).getSprite();
                let angle = Phaser.Math.DegToRad( 72*(i-1));
                this.beastSprite[i] = new SpriteContainer(this, this.selector.xObj, this.selector.yObj, 0.69, texture, null);
                this.beastSprite[i].x += 90*Math.cos(angle);
                this.beastSprite[i].y += 90*Math.sin(angle);
                this.invent.getPlayerInfo().getBeast(i).destroy();
            }
        this.beastPos = [];
        for (var i = 0; i < 5; ++i)
            {
                let angle = Phaser.Math.DegToRad(72*(i-1));
                this.beastPos[i] = new MenuButton(" " + (i + 1) + " ", this, this.selector.xObj, this.selector.yObj + 0.01, 0.2, 0x920092, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
                this.beastPos[i].x += 56*Math.cos(angle);
                this.beastPos[i].y += 56*Math.sin(angle);
            }
        this.pent2 = this.add.sprite((1 - this.selector.xObj)*800, this.selector.yObj*600, 'pent', 0);
        this.pent2.setScale(0.3).setFlipX(true);
        this.rivalBeastPos = [];
        for (var i = 0; i < 5; ++i)
            {
                //console.log(this.combatRival.getBeast(i))
                let texture = this.combatRival.getBeast(i).getSprite();

                let angle = Phaser.Math.DegToRad(180 + 72*(i-1));
                this.rivalBeastPos[i] = new SpriteContainer(this, this.pent2.x/800, this.selector.yObj, 0.69, texture, null);
                this.rivalBeastPos[i].x += 90*Math.cos(angle);
                this.rivalBeastPos[i].y -= 90*Math.sin(angle);
                this.rivalBeastPos[i].getSprite().setFlipX(true);
            }
        //BOTON PARA IR AL COMBATE
        this.avisoEquipo = this.add.text(400, 20, '', {fontSize: '18px', color: '#ffdd88'}).setOrigin(0.5);
        this.buttonCombate = new MenuButton("COMBAT", this, 0.90, 0.95, 0.27, 0x920092, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.buttonCombate.setFuncionality(null, 
            function(datosButton = datos)
            {
                const equipo = this.scene.invent.getPlayerInfo();
                if ([1, 2, 3, 4, 5].some(pos => !equipo.getBeastName(pos))) {
                    this.scene.avisoEquipo.setText('Completa las 5 posiciones antes de combatir.');
                    return;
                }
                this.scene.avisoEquipo.setText('');
                //console.log(datosButton);
                this.scene.scene.start(
                    'genCombat', 
                    datosButton,
                );
            }
        );
            
    }

    update(t, dt)
    {
       this.buttonNextPos.update(dt);
       this.buttonPrevPos.update(dt);
    }

    assingPlayerBeastPos(texture, n)
    {
        if (this.beastSprite[n] != null) this.beastSprite[n].destroy();

        let angle = Phaser.Math.DegToRad( 72*(n-1));
        this.beastSprite[n] = new SpriteContainer(this, this.selector.xObj, this.selector.yObj, 0.69, texture, null);
        this.beastSprite[n].x += 90*Math.cos(angle);
        this.beastSprite[n].y += 90*Math.sin(angle);
    }
    createBeastInfoPanel(NAME, HP, ATQ, DEF, COOLDOWN, EQUIPPABLE, TIER)
    {
        this.infoPanel = new MenuButton(
            NAME + "\nBEAST STATS:\nTIER: "+TIER+"\nHP: "+HP+"\nATQ: "+ATQ+"\nDEF: "+DEF+"\nCOOLDOWN: "+COOLDOWN+"seg\nEQUIP: "+(EQUIPPABLE?"SI":"NO"), 
            this, 
            0.885, 
            0.67, 
            0.16, 
            0xc9bc98,
            {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
    }

    getSelectorForButton()
    {
        return this.selector;    
    }
    getSelectorCounter()
    {
        return this.position;    
    }
    setSceneRival(rivalinfo){
        this.combatRival = rivalinfo;
    }

}
