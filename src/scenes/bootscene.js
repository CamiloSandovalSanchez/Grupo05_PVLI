import InventoryData from "../selection/logicinventory/inventorydata.js";


export default class bootScene extends Phaser.Scene{

    constructor()
    {
        super({key: 'bootscene'});

    }

    preload()
    {
        this.load.image('puff', './assets/criaturas/smokepuff_jtr.png');
        this.load.image('aquablob', './assets/criaturas/aquablob_jtr.png');
        this.load.image('golem', './assets/criaturas/golem_jtr.png');
        this.load.image('lavaslime', './assets/criaturas/lavaslime_jtr.png');
        this.load.image('lightspirit', './assets/criaturas/lightningspirit_jtr.png');
        this.load.image('cerbero', './assets/criaturas/cerbero_jtr.png');
        this.load.image('hada', './assets/criaturas/hada_jtr.png');
        this.load.image('sirena', './assets/criaturas/sirena_jtr.png');
        this.load.image('torbellino', './assets/criaturas/torbellino_jtr.png');
        this.load.image('atlas', './assets/criaturas/atlas_jtr.png');
        this.load.image('barco', './assets/criaturas/barcopirata_jtr.png');
        this.load.image('apolo', './assets/criaturas/apolo_dios_de_sol_jtr.png');
        this.load.image('hecaton', './assets/criaturas/hecatonquiros_jtr.png');
        this.load.image('medusa', './assets/criaturas/medusa_jtr.png');
        this.load.image('seth', './assets/criaturas/seth_jtr.png');
        this.load.image('acelerador', './assets/criaturas/acelerador_jtr.png');
        this.load.image('kraken', './assets/criaturas/kraken_jtr.png');
        this.load.image('bloodbath', './assets/criaturas/bloodbath_jtr.png');
        this.load.image('leondefuego', './assets/criaturas/leon_jtr.png');
        this.load.image('baihu', './assets/criaturas/baihu_jtr.png');
        this.load.image('oveja', './assets/criaturas/sheep_jtr.png');
        this.load.image('taurox', './assets/criaturas/taurox_jtr.png');
        this.load.image('arbolsabio', './assets/criaturas/arbol_jtr.png');
        this.load.image('elefante', './assets/criaturas/elefante_jtr.png');
        this.load.image('fenrir', './assets/criaturas/fenrir_jtr.png');
        this.load.image('relojero', './assets/criaturas/maestro_jtr.png');
        this.load.image('hydra', './assets/criaturas/hydra_jtr.png');
        
        //CARTAS
        //reverso cartas por tiers 
        this.load.image('c1WATER', './assets/cartas/carta1_agua_back.png');
        this.load.image('c1EARTH', './assets/cartas/carta1_tierra_back.png');
        this.load.image('c1FIRE', './assets/cartas/carta1_fuego_back.png');
        this.load.image('c1AIR', './assets/cartas/carta1_aire_back.png');
        this.load.image('c1ELECTRIC', './assets/cartas/carta1_electric_back.png');
        this.load.image('c2WATER', './assets/cartas/carta2_agua_back.png');
        this.load.image('c2EARTH', './assets/cartas/carta2_tierra_back.png');
        this.load.image('c2FIRE', './assets/cartas/carta2_fuego_back.png');
        this.load.image('c2AIR', './assets/cartas/carta2_aire_back.png');
        this.load.image('c2ELECTRIC', './assets/cartas/carta2_electric_back.png');
        this.load.image('c3WATER', './assets/cartas/carta3_agua_back.png');
        this.load.image('c3EARTH', './assets/cartas/carta3_tierra_back.png');
        this.load.image('c3FIRE', './assets/cartas/carta3_fuego_back.png');
        this.load.image('c3AIR', './assets/cartas/carta3_aire_back.png');
        this.load.image('c3ELECTRIC', './assets/cartas/carta3_electric_back.png');
        this.load.image('c1DEATH', './assets/cartas/carta_death_back.png');
        this.load.image('c1LIFE', './assets/cartas/carta_vida_back.png');
        this.load.image('c2DEATH', './assets/cartas/carta_death_back.png');
        this.load.image('c2LIFE', './assets/cartas/carta_vida_back.png');
        this.load.image('c3DEATH', './assets/cartas/carta_death_back.png');
        this.load.image('c3LIFE', './assets/cartas/carta_vida_back.png');
        this.load.image('cdragbound', './assets/cartas/carta_dragbounds.png');
        //cartas criaturas
        this.load.image('cApolo', './assets/cartas/carta_apolo.png');
        this.load.image('cAtlas', './assets/cartas/carta_atlas.png');
        this.load.image('cAquaBlob', './assets/cartas/carta_aquablob.png');
        this.load.image('cGolem', './assets/cartas/carta_golem.png');
        this.load.image('cSmokePuff', './assets/cartas/carta_smokepuff.png');
        this.load.image('cLightningSpirit', './assets/cartas/carta_lightspirit.png');
        this.load.image('cLavaSlime', './assets/cartas/carta_lavaslime.png');
        this.load.image('cKraken', './assets/cartas/carta_kraken.png');
        this.load.image('cBarcoPirata', './assets/cartas/carta_barco.png');
        this.load.image('cSeth', './assets/cartas/carta_seth.png');
        this.load.image('cMedusa', './assets/cartas/carta_medusa.png');
        this.load.image('cSirena', './assets/cartas/carta_sirena.png');
        this.load.image('cCerbero', './assets/cartas/carta_cerbero.png');
        this.load.image('cTorbellino', './assets/cartas/carta_torbellino.png');
        this.load.image('cHecatonquiros', './assets/cartas/carta_hecan.png');
        this.load.image('cHada', './assets/cartas/carta_hada.png');
        this.load.image('cAceleradorDeParticulas', './assets/cartas/carta_acelerador.png');
        this.load.image('cBloodbath', './assets/cartas/carta_bloodbath.png');
        this.load.image('cLeonDeFuego', './assets/cartas/carta_leon.png');
        this.load.image('cFenrir', './assets/cartas/carta_fenrir.png');
        this.load.image('cArbolSabio', './assets/cartas/carta_arbolsabio.png');
        this.load.image('cElefanteElectrico', './assets/cartas/carta_elefante.png');
        this.load.image('cOvejaDePiedra', './assets/cartas/carta_sheep.png');
        this.load.image('cBaihu', './assets/cartas/carta_baihu.png');
        this.load.image('cRelojeroMaestro', './assets/cartas/carta_relojero.png');
        this.load.image('cTaurox', './assets/cartas/carta_taurox.png');
        this.load.image('cHydra', './assets/cartas/carta_hydra.png');


        this.load.image('logo', './assets/logo_janitortherotator.png');
        this.load.image('janitor', './assets/janitor.png');
        this.load.image('rata', './assets/rata_comecables.png');
        this.load.image('ratabasic', './assets/rata_comecablesbasic.png');
        this.load.image('janitor', './assets/janitor.png');
        this.load.image('fondo', './assets/fondo_jantherot.png');
        this.load.image('fondoPasillo', './assets/pasillo_jantherot.png');
        this.load.image('fondoInvent', './assets/fondoinvent.png');
        this.load.image('pent', './assets/pentagon.png');
        this.load.image('healthbarBG', './assets/health_bar/health_background.png');
        this.load.image('healthbarFILL', './assets/health_bar/health_fill.png');
        this.load.image('start', 'assets/start.png');
        this.load.image('buildupbarBG', './assets/buildup_bar/buildup_background.png');
        this.load.image('buildupbarFILL', './assets/buildup_bar/buildup_fill.png');

        this.load.image('rotatebuttonBG', './assets/rotate_button/rotatebutton_background.png');
        this.load.image('rotatebuttonFILL', './assets/rotate_button/rotatebutton_fill.png');
        this.load.image('rotatebuttonFG_CW', './assets/rotate_button/rotatebutton_clockwise_foreground.png');
        this.load.image('rotatebuttonFG_CCW', './assets/rotate_button/rotatebutton_counterclockwise_foreground.png');

        this.load.spritesheet('janitorSheet', './assets/janitor_1.png', {
            frameWidth: 1200,
            frameHeight: 1440
        });
    }

    create()
    {
        this.invent = new InventoryData(this);
        this.invent.addBeastInventory("SmokePuff", "bleh");
        this.invent.addBeastInventory("LightningSpirit", "bleh");
        this.invent.addBeastInventory("AquaBlob", "bleh");
        this.invent.addBeastInventory("Golem", "bleh");
        this.invent.addBeastInventory("LavaSlime", "bleh");
        this.scene.start('mainmenu');

    }

    update(t, dt)
    {
    }
    
    createAnims(){ //Esto mejor en una escena de boot, donde vaya a ejecutarse una única vez.
 
        this.anims.create({
            key: "janitor_idle",
            frames: this.anims.generateFrameNumbers("janitorSheet", { start: 0, end: 5 }),
            frameRate: 6,
            repeat: -1
        }); 
    }

    menuTweens(){
    }

}