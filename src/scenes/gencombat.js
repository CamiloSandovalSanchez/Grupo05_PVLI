
import Pentagon from '../combat/pentagon.js'
import TeamLeader from '../combat/teamleader.js';
import SpriteContainer from '../render/spritecontainer.js';
import RotateButton from '../render/filldisplay/rotatebutton.js';
import HasHealth from '../health/hashealth.js';
import AttackHandler from '../attack/attackhandler.js';
import AttackInfo from '../utility/attackinfo.js';
import Element from '../utility/element.js';
import EntityManager from '../managers/entitymanager.js';
import GameManager from '../managers/gamemanager.js';
import RivalInfo from '../utility/rivalinfo.js';
import InventoryData from '../selection/logicinventory/inventorydata.js'; 
// import MenuButton from '../render/menubutton.js';


 export default class genCombat extends Phaser.Scene{

    constructor()
    {
        super({key: 'genCombat'});

        this.combatRival;

    }

    preload()   
    {

	}

    create(datos = null)
    {
        this.datosCombate = datos;

        var bgImage = this.add.image(0,0,'fondoPasillo').setOrigin(0,0);
        bgImage.setScale(0.338);
        
        this.EntityManager = new EntityManager(this);
        this.GameManager = new GameManager(this);
        this.InventoryData = new InventoryData(this);

        this.setSceneRival(datos.encuentro.rivalInfo);//INICIALIZA LA VARIABLE DE RIVALINFO
        
        this.combatRival.changeSceneForBuild(this);//Cambia la escena donde se crean los containers a esta;
        this.combatRival.buildRivalConfig();//Crea los containers
    
        this.pentagon2 = new Pentagon(
            this.combatRival.getBeast(0), 
            this.combatRival.getBeast(1), 
            this.combatRival.getBeast(2), 
            this.combatRival.getBeast(3), 
            this.combatRival.getBeast(4), 
            this.combatRival.getLeader(),
            new SpriteContainer(this, 0.72, 0.65, 1, 'pent', 0), 
            new RotateButton(this, -0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CCW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, false, {textLeftMargin: 40, textRightMargin: 40}),
            new RotateButton(this, 0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, true, {textLeftMargin: 40, textRightMargin: 40})
        );

        this.InventoryData.getPlayerInfo().changeSceneForBuild(this);//Cambia la escena donde se crean los containers a esta;
        this.InventoryData.getPlayerInfo().buildRivalConfig();//Crea los containers
    
        this.pentagon1 = new Pentagon(
            this.InventoryData.getPlayerInfo().getBeast(0), 
            this.InventoryData.getPlayerInfo().getBeast(1), 
            this.InventoryData.getPlayerInfo().getBeast(2), 
            this.InventoryData.getPlayerInfo().getBeast(3), 
            this.InventoryData.getPlayerInfo().getBeast(4), 
            this.InventoryData.getPlayerInfo().getLeader(),
            new SpriteContainer(this, 0.28, 0.65, 1, 'pent', 0), 
            new RotateButton(this, -0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CCW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, false, {textLeftMargin: 40, textRightMargin: 40}),
            new RotateButton(this, 0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, true, {textLeftMargin: 40, textRightMargin: 40})
        );
    
        this.pentagon1.setRivalPentagon(this.pentagon2);
        this.pentagon2.setRivalPentagon(this.pentagon1);
        
    }

    update(t, dt)
    {
        this.pentagon1.update(dt);
        this.pentagon2.update(dt);
    }

    setSceneRival(rivalinfo){
        this.combatRival = rivalinfo;
    }

}