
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
        let elementAir = new Element(Element.types.AIR);
        let elementWater = new Element(Element.types.WATER);
        let elementFire = new Element(Element.types.FIRE);
        let elementEarth = new Element(Element.types.EARTH);
        let elementElectric = new Element(Element.types.ELECTRIC);
        let elementLife = new Element(Element.types.LIFE);
        let elementDeath = new Element(Element.types.DEATH);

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
            new RotateButton(this, 0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, true, {textLeftMargin: 40, textRightMargin: 40}), 10
        );
            
    
        this.puff6 = this.EntityManager.spawnBeast(elementEarth, EntityManager.tags.Golem);
        
        this.puff7 = this.EntityManager.spawnBeast(elementEarth, EntityManager.tags.Hecatonquiros);
    
        this.puff8 = this.EntityManager.spawnBeast(elementWater, EntityManager.tags.AquaBlob);
    
        this.puff9 = this.EntityManager.spawnBeast(elementAir, EntityManager.tags.SmokePuff);
    
        this.puff10 = this.EntityManager.spawnBeast(elementAir, EntityManager.tags.SmokePuff);
        
        this.leader2 = this.EntityManager.spawnLeader(EntityManager.tags.Janitor);
    
        this.pentagon1 = new Pentagon(this.puff6, this.puff7, this.puff8, this.puff9, this.puff10, this.leader2,
            new SpriteContainer(this, 0.28, 0.65, 1, 'pent', 0),
            new RotateButton(this, -0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CCW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, false, {textLeftMargin: 40, textRightMargin: 40}),
            new RotateButton(this, 0.1, 0.25, 0.4, 'rotatebuttonBG', 0, 'rotatebuttonFILL', 0, 'rotatebuttonFG_CW', 0, 0, Pentagon.DEFAULT_ROTATIONCOOLDOWN, true, {textLeftMargin: 40, textRightMargin: 40}),
        );
    
        this.pentagon1.setRivalPentagon(this.pentagon2);
        this.pentagon2.setRivalPentagon(this.pentagon1);

        const pentagons = [this.pentagon1, this.pentagon2];

        for (const pentagon of pentagons) {
            const beasts = pentagon.getBeasts();

            const stats = beasts.map(beast => {
                if (beast === null) return null;
                return beast.getStats();
            });

            for (let i = 0; i < beasts.length; i++) {
                if (beasts[i] === null) continue;

                beasts[i].applyNeighborStats(
                    stats[i],
                    stats[(i + 4) % 5],
                    stats[(i + 1) % 5]
                );
            }
        }
    
        this.GameManager.startBattle();
        this.events.once('shutdown', () => this.GameManager.freezeBattle());

        // this.backButton = new MenuButton("Back to map", this, 0.125, 0.05, 0.25, 0x880099, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        
        // this.backButton.setFuncionality(
        //     'mapScene',
        //     function f2()
        //     {
        //         if (datos.encuentro.tipo === 'Combate') {
        //             // Usa la casilla que envio el mapa. Si falta, recupera la ultima posicion guardada.
        //             const casillaId = datos.casillaId || this.registry.get('progresoMapa');
        //             // Vuelve al mapa y le envia el aviso de combate terminado.
        //             this.scene.scene.start('mapScene', {
        //                 // Este aviso permite que el mapa conceda XP y muestre la eleccion de bestias.
        //                 // { casillaId } es una forma corta de guardar la variable con su mismo nombre.
        //                 combateCompletado: { casillaId }
        //             });
        //         // En el caso del jefe vuelve al mapa sin enviar la recompensa normal de combate.
        //         } else {
        //             // Abre de nuevo el mapa.
        //             this.scene.scene.start('mapScene');
        //         }
            
        // });
        
    }

    update(t, dt)
    {
        this.pentagon1.update(dt);
        this.pentagon2.update(dt);
        // this.backButton.update(dt);
    }

    setSceneRival(rivalinfo){
        this.combatRival = rivalinfo;
    }

}
