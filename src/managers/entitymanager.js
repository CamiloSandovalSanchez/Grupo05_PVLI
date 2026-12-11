import Beast from '../combat/beast.js'
import HasHealth from "../health/hashealth.js";
import Element from '../utility/element.js';
import DefaultAttack from '../attack/defaultattackhandler.js';
import MultiAttack from '../attack/multiattackhandler.js';
import AttackInfo from '../utility/attackinfo.js';
import SpriteContainer from '../render/spritecontainer.js';
import HealthBar from '../render/filldisplay/healthbar.js';
import BuildupBar from '../render/filldisplay/buildupbar.js';
import TeamLeader from '../combat/teamleader.js';
import GlobalAttack from '../attack/globalattackhandler.js';
import Bloodbath from '../attack/beastexclusives/bloodbath.js';
import Hada from '../attack/beastexclusives/hada.js';
import Kraken from '../attack/beastexclusives/kraken.js';
import BarcoPirataBestia from '../attack/beastexclusives/barquitopirata.js';
import OraculoDeLasMareas from '../attack/beastexclusives/oraculo.js';
import Torbellino from '../attack/beastexclusives/whirlwind.js';
import LeonDeFuego from '../attack/beastexclusives/leondefuego.js';
import HorrorAbisal from '../attack/beastexclusives/horrorabisal.js';
import EsponjaDeMar from '../attack/beastexclusives/esponjademar.js';
import ElHorno from '../attack/beastexclusives/elhorno.js';
import Taurox from '../attack/beastexclusives/taurox.js';
import Sirena from '../attack/beastexclusives/sirena.js';
import Leviathan from '../attack/beastexclusives/leviathan.js';
import ApoloDiosDelSol from '../attack/beastexclusives/apolodiosdelsol.js';
import Djinn from '../attack/beastexclusives/djinn.js';
import HiddenAttack from '../attack/hiddenattackhandler.js';
import PenetrateAttack from '../attack/penetrationattackhandler.js';
import VampAttack from '../attack/vampireattackhandler.js';
import Gaia from '../attack/beastexclusives/gaia.js';
import Leshen from '../attack/beastexclusives/leshen.js';
import AceleradorDeParticulas from '../attack/beastexclusives/particleacc.js';
import Aracne from '../attack/beastexclusives/aracne.js';
import Tifon from '../attack/beastexclusives/tifon.js';


export default class EntityManager
{
    // Variables de la clase:
    static instance;
    #scene;

    // Se guardan los tags de las bestias aquí
static tags = Object.freeze({
    AquaBlob: [1, "WATER"],
    Kraken: [2, "WATER"],
    BarcoPirata: [3, "WATER"],
    OraculoDeLasMareas: [4, "WATER"],
    HorrorAbisal: [5, "WATER"],
    Sirena: [6, "WATER"],
    Leviathan: [7, "WATER"],
    EsponjaDeMar: [8, "WATER"],

    LavaSlime: [9, "FIRE"],
    Cerbero: [10, "FIRE"],
    ElHorno: [11, "FIRE"],
    LeonDeFuego: [12, "FIRE"],
    Taurox: [13, "FIRE"],
    Ifrit: [14, "FIRE"],
    Apolo: [15, "FIRE"],

    SmokePuff: [16, "AIR"],
    Grifo: [17, "AIR"],
    Djinn: [18, "AIR"],
    Pegaso: [19, "AIR"],
    Hada: [20, "AIR"],
    Arcangel: [21, "AIR"],
    Querubin: [22, "AIR"],
    Torbellino: [23, "AIR"],

    Golem: [24, "EARTH"],
    OvejaDePiedra: [25, "EARTH"],
    Hydra: [26, "EARTH"],
    Medusa: [27, "EARTH"],
    GargolaDePiedra: [28, "EARTH"],
    Hecatonquiros: [29, "EARTH"],
    Atlas: [30, "EARTH"],
    Tifon: [31, "EARTH"],

    LightningSpirit: [32, "ELECTRIC"],
    Chispas: [33, "ELECTRIC"],
    AceleradorDeParticulas: [34, "ELECTRIC"],
    ElefanteElectrico: [35, "ELECTRIC"],
    Seth: [36, "ELECTRIC"],
    MaestroDeLasBaratijas: [37, "ELECTRIC"],
    RelojeroMaestro: [38, "ELECTRIC"],
    Fenrir: [39, "ELECTRIC"],

    BestiaEnredadera: [40, "LIFE"],
    ArbolSabio: [41, "LIFE"],
    Gaia: [42, "LIFE"],
    Leshen: [43, "LIFE"],
    Ninfa: [44, "LIFE"],

    Aracne: [45, "DEATH"],
    Hades: [46, "DEATH"],
    Baihu: [47, "DEATH"],
    Bloodbath: [48, "DEATH"],

    Janitor: 49,

    T1Enemy1: 50,
    T1Enemy2: 51,
    T1Enemy3: 52,
    T1Enemy4: 53,
    T1Enemy5: 54,
    T1Enemy6: 55,

    T2Enemy1: 56,
    T2Enemy2: 57,
    T2Enemy3: 58,
    T2Enemy4: 59,

    T3Enemy1: 60,
    T3Enemy2: 61,
    T3Enemy3: 62,
    T3Enemy4: 63,
    T3Enemy5: 64
});
    
    // Las exceciones ya son controladas a la hora de tratar de crear una bestia asi que no son necesarias en este manager
    constructor(scene)
    {
       if (EntityManager.instance) {
            EntityManager.instance.#scene = scene;
            return EntityManager.instance;
        }
        
        // Todo el código del constructor aquí
        //console.log(scene);
        if (scene instanceof Phaser.Scene) this.#scene = scene;
        else console.error("Constructora de BeastManager llamada con parámetro scene inválido. Funcionará mal");

        EntityManager.instance = this;
    }

    spawnLeader(tag){
        switch(tag){
            case (EntityManager.tags.Janitor): return this.#loadJanitor();
            
            case (EntityManager.tags.T1Enemy1): return this.#loadEnemy();
            case (EntityManager.tags.T1Enemy2): return this.#loadEnemy();
            case (EntityManager.tags.T1Enemy3): return this.#loadEnemy();
            case (EntityManager.tags.T1Enemy4): return this.#loadEnemy();
            case (EntityManager.tags.T1Enemy5): return this.#loadEnemy();
            case (EntityManager.tags.T1Enemy6): return this.#loadEnemy();
            
            case (EntityManager.tags.T2Enemy1): return this.#loadEnemy();
            case (EntityManager.tags.T2Enemy2): return this.#loadEnemy();
            case (EntityManager.tags.T2Enemy3): return this.#loadEnemy();
            case (EntityManager.tags.T2Enemy4): return this.#loadEnemy();

            case (EntityManager.tags.T3Enemy1): return this.#loadEnemy();
            case (EntityManager.tags.T3Enemy2): return this.#loadEnemy();
            case (EntityManager.tags.T3Enemy3): return this.#loadEnemy();
            case (EntityManager.tags.T3Enemy4): return this.#loadEnemy();
            case (EntityManager.tags.T3Enemy5): return this.#loadEnemy();
            default: return this.#loadEnemy();
        }
    }

    // Métodos de identificación de bestia
    // Uso de return para devolver la instancia a la bestia y así mantener todas sus funciones
    spawnBeast(element, tag)
    {
        element = Element.CheckForElement(element);
        if (element instanceof Element)
        {
            switch (element.getType())
            {
                case (Element.types.AIR): 
                    return this.#searchAir(tag[0]);
                case (Element.types.FIRE): 
                    return this.#searchFire(tag[0]);
                case (Element.types.WATER): 
                    return this.#searchWater(tag[0]);
                case (Element.types.EARTH): 
                    return this.#searchEarth(tag[0]);
                case (Element.types.ELECTRIC): 
                    return this.#searchElectric(tag[0]);
                case (Element.types.LIFE): 
                    return this.#searchLife(tag[0]);
                case (Element.types.DEATH): 
                    return this.#searchDeath(tag[0]);
            }
        }
        else console.error("Se ha introducido en spawnBeast del BeastManager el parámetro elemento mal.")
    }

    #searchWater(tag)
{
    switch(tag)
    {
        case EntityManager.tags.AquaBlob[0]: return this.#loadAquaBlob();
        case EntityManager.tags.Kraken[0]: return this.#loadKraken();
        case EntityManager.tags.BarcoPirata[0]: return this.#loadBarcoPirata();
        case EntityManager.tags.OraculoDeLasMareas[0]: return this.#loadOraculoDeLasMareas();
        case EntityManager.tags.HorrorAbisal[0]: return this.#loadHorrorAbisal();
        case EntityManager.tags.Sirena[0]: return this.#loadSirena();
        case EntityManager.tags.Leviathan[0]: return this.#loadLeviathan();
        case EntityManager.tags.EsponjaDeMar[0]: return this.#loadEsponjaDeMar();
        default: throw new Error("No se ha encontrado la bestia de agua.");
    }
}

#searchFire(tag)
{
    switch(tag)
    {
        case EntityManager.tags.LavaSlime[0]: return this.#loadLavaSlime();
        case EntityManager.tags.Cerbero[0]: return this.#loadCerbero();
        case EntityManager.tags.ElHorno[0]: return this.#loadElHorno();;
        case EntityManager.tags.LeonDeFuego[0]: return this.#loadLeonDeFuego();
        case EntityManager.tags.Taurox[0]: return this.#loadTaurox();
        case EntityManager.tags.Ifrit[0]: return this.#loadIfrit();
        case EntityManager.tags.Apolo[0]: return this.#loadApolo();
        default: throw new Error("No se ha encontrado la bestia de fuego.");
    }
}

#searchAir(tag)
{
    switch(tag)
    {
        case EntityManager.tags.SmokePuff[0]: return this.#loadSmokePuff();
        case EntityManager.tags.Grifo[0]: return this.#loadGrifo();
        case EntityManager.tags.Djinn[0]: return this.#loadDjinn();
        case EntityManager.tags.Pegaso[0]: return this.#loadPegaso();
        case EntityManager.tags.Hada[0]: return this.#loadHada();
        case EntityManager.tags.Arcangel[0]: return this.#loadArcangel();
        case EntityManager.tags.Querubin[0]: return this.#loadQuerubin();
        case EntityManager.tags.Torbellino[0]: return this.#loadTorbellino();
        default: throw new Error("No se ha encontrado la bestia de aire.");
    }
}

#searchEarth(tag)
{
    switch(tag)
    {
        case EntityManager.tags.Golem[0]: return this.#loadGolem();
        case EntityManager.tags.OvejaDePiedra[0]: return this.#loadOvejaDePiedra();
        case EntityManager.tags.Hydra[0]: return this.#loadHydra();
        case EntityManager.tags.Medusa[0]: return this.#loadMedusa();
        case EntityManager.tags.GargolaDePiedra[0]: return this.#loadGargolaDePiedra();
        case EntityManager.tags.Hecatonquiros[0]: return this.#loadHecatonquiros();
        case EntityManager.tags.Atlas[0]: return this.#loadAtlas();
        case EntityManager.tags.Tifon[0]: return this.#loadTifon();
        default: throw new Error("No se ha encontrado la bestia de tierra.");
    }
}

#searchElectric(tag)
{
    switch(tag)
    {
        case EntityManager.tags.LightningSpirit[0]: return this.#loadLightningSpirit();
        case EntityManager.tags.Chispas[0]: return this.#loadChispas();
        case EntityManager.tags.AceleradorDeParticulas[0]: return this.#loadAceleradorDeParticulas();
        case EntityManager.tags.ElefanteElectrico[0]: return this.#loadElefanteElectrico();
        case EntityManager.tags.Seth[0]: return this.#loadSeth();
        case EntityManager.tags.MaestroDeLasBaratijas[0]: return this.#loadMaestroDeLasBaratijas();
        case EntityManager.tags.RelojeroMaestro[0]: return this.#loadRelojeroMaestro();
        case EntityManager.tags.Fenrir[0]: return this.#loadFenrir();
        default: throw new Error("No se ha encontrado la bestia de electricidad.");
    }
}

#searchLife(tag)
{
    switch(tag)
    {
        case EntityManager.tags.BestiaEnredadera[0]: return this.#loadBestiaEnredadera();
        case EntityManager.tags.ArbolSabio[0]: return this.#loadArbolSabio();
        case EntityManager.tags.Gaia[0]: return this.#loadGaia();
        case EntityManager.tags.Leshen[0]: return this.#loadLeshen();
        case EntityManager.tags.Ninfa[0]: return this.#loadNinfa();
        default: throw new Error("No se ha encontrado la bestia de vida.");
    }
}

#searchDeath(tag)
{
    switch(tag)
    {
        case EntityManager.tags.Aracne[0]: return this.#loadAracne();
        case EntityManager.tags.Hades[0]: return this.#loadHades();
        case EntityManager.tags.Baihu[0]: return this.#loadBaihu();
        case EntityManager.tags.Bloodbath[0]: return this.#loadBloodbath();
        default: throw new Error("No se ha encontrado la bestia de muerte.");
    }
}


    /* ------------------------------------------- */
    /* ----- Métodos de creación de líderes ------ */
    /* ------------------------------------------- */

    #loadJanitor(){
        let elementLeader = new Element(Element.types.NEUTRAL);
        return new TeamLeader(
            true,
            new HasHealth(100, 0, elementLeader),
            new DefaultAttack(new AttackInfo(0, AttackInfo.attackTypes.NORMAL, elementLeader), 5000),
            new SpriteContainer(this.#scene, -0.2, 0, 0.8, 'janitorSheet', 0),
            new HealthBar(this.#scene, -15, 100, 'healthbarBG', 0, 'healthbarFILL', 0, 100, 100)
        );
    }

    #loadEnemy(){
        let elementLeader = new Element(Element.types.NEUTRAL);
        return new TeamLeader(
            false,
            new HasHealth(50, 0, elementLeader),
            new DefaultAttack(new AttackInfo(0, AttackInfo.attackTypes.NORMAL, elementLeader), 5000),
            new SpriteContainer(this.#scene, 0.2, 0, 0.8, 'janitor', 0),
            new HealthBar(this.#scene, 15, 100, 'healthbarBG', 0, 'healthbarFILL', 0, 50, 50)
        );
    }

    /* ------------------------------------------- */
    /* ----- Métodos de creación de bestias ------ */
    /* ------------------------------------------- */
    #createBeast(health, attack, defense, cooldown, elementType, texture, scale = 0.7, AttackClass = DefaultAttack, attackType = AttackInfo.attackTypes.NORMAL, canHurtLeader = true, BeastClass = Beast)
    {
        const element = new Element(elementType);
        const cannotAttack = cooldown === null;

        if (cannotAttack) {
            attackType = AttackInfo.attackTypes.UNABLE;
            cooldown = 1000;
        }

        if (!this.#scene.textures.exists(texture)) {
            texture = "puff";
        }

        return new BeastClass(
            new HasHealth(health, defense, element),
            new AttackClass(new AttackInfo(attack, attackType, element, canHurtLeader), cooldown),
            new SpriteContainer(this.#scene, 0, 0, scale, texture, 0),
            new HealthBar(this.#scene, 0, -75, "healthbarBG", 0, "healthbarFILL", 0, health, health),
            new BuildupBar(this.#scene, 0, 75, "buildupbarBG", 0, "buildupbarFILL", 0, 0, cooldown)
        );
    }
     #loadAquaBlob(){
    return this.#createBeast(65, 10, 0, 5000, Element.types.WATER, "aquablob", 0.65);
    }

    #loadKraken(){
        return this.#createBeast(105, 20, 0, 9000, Element.types.WATER, "kraken", undefined, Kraken, undefined, false);
    }

    #loadBarcoPirata(){
        return this.#createBeast(55, 25, 0, 5000, Element.types.WATER, "barco", 0.75, undefined, undefined, undefined, BarcoPirataBestia);
    }

    #loadOraculoDeLasMareas(){
        return this.#createBeast(75, 5, 0, 5000, Element.types.WATER, "oraculo", undefined, undefined, undefined, undefined, OraculoDeLasMareas);
    }

    #loadHorrorAbisal(){
        return this.#createBeast(75, 15, 0, 5000, Element.types.WATER, "horrorabisal", undefined, undefined, undefined, undefined, HorrorAbisal);
    }

    #loadSirena(){
        return this.#createBeast(45, 10, 5, 5000, Element.types.WATER, "sirena", undefined, undefined, undefined, undefined, Sirena);
    }

    #loadLeviathan(){
        return this.#createBeast(125, 20, 0, 15000, Element.types.WATER, "leviathan", undefined, Leviathan);
    }

    #loadEsponjaDeMar(){
        return this.#createBeast(60, 0, 5, null, Element.types.WATER, "esponja", undefined, undefined, undefined, undefined, EsponjaDeMar);
    }

    #loadLavaSlime(){
        return this.#createBeast(50, 20, 0, 5000, Element.types.FIRE, "lavaslime");
    }

    #loadCerbero(){
        return this.#createBeast(70, 10, 0, 4000, Element.types.FIRE, "cerbero", 0.7, MultiAttack, AttackInfo.attackTypes.NORMAL, false);
    }

    #loadElHorno(){
        return this.#createBeast(100, 5, 10, 20000, Element.types.FIRE, "elhorno", undefined, ElHorno);
    }

    #loadLeonDeFuego(){
        return this.#createBeast(110, 20, 0, 7500, Element.types.FIRE, "leondefuego", undefined, undefined, undefined, undefined, LeonDeFuego);
    }

    #loadTaurox(){
        return this.#createBeast(100, 30, 0, 12000, Element.types.FIRE, "taurox", 0.7, DefaultAttack, AttackInfo.attackTypes.PIERCING, undefined, Taurox);
    }

    #loadIfrit(){
        return this.#createBeast(80, 0, 0, 4000, Element.types.FIRE, "ifrit", 0.7, DefaultAttack, AttackInfo.attackTypes.PIERCING);
    }

    #loadApolo(){
        return this.#createBeast(130, 40, 0, 12000, Element.types.FIRE, "apolo", undefined, undefined, undefined, undefined, ApoloDiosDelSol);
    }

    #loadSmokePuff(){
        return this.#createBeast(50, 10, 5, 5000, Element.types.AIR, "puff", 0.65);
    }

    #loadGrifo(){
        return this.#createBeast(90, 10, 0, 10000, Element.types.AIR, "grifo", undefined, AttackInfo.attackTypes.DIRECT);
    }

    #loadDjinn(){
        return this.#createBeast(75, 0, 0, 6000, Element.types.AIR, "djinn", undefined, undefined, undefined, undefined, Djinn);
    }

    #loadPegaso(){
        return this.#createBeast(50, 15, 0, 4500, Element.types.AIR, "pegaso", undefined, HiddenAttack);
    }

    #loadHada(){
        return this.#createBeast(50, 5, 10, 5000, Element.types.AIR, "hada", 0.7, Hada);
    }

    #loadArcangel(){
        return this.#createBeast(100, 5, 5, 8000, Element.types.AIR, "arcangel");
    }

    #loadQuerubin(){
        return this.#createBeast(100, 15, 10, 10000, Element.types.AIR, "querubin");
    }

    #loadTorbellino(){
        return this.#createBeast(65, 10, 5, 7000, Element.types.AIR, "torbellino", undefined, undefined, undefined, undefined, Torbellino);
    }

    #loadGolem(){
        return this.#createBeast(70, 15, 5, 8000, Element.types.EARTH, "golem", 0.65);
    }

    #loadOvejaDePiedra(){
        return this.#createBeast(15, 5, 30, 5000, Element.types.EARTH, "ovejapiedra");
    }

    #loadHydra(){
        return this.#createBeast(60, 15, 0, 5000, Element.types.EARTH, "hydra");
    }

    #loadMedusa(){
        return this.#createBeast(40, 0, 0, 15000, Element.types.EARTH, "medusa", 0.8, undefined, AttackInfo.attackTypes.DEATH_TOUCH);
    }

    #loadGargolaDePiedra(){
        return this.#createBeast(75, 15, 10, null, Element.types.EARTH, "gargola");
    }

    #loadHecatonquiros(){
        const beast = this.#createBeast(50, 0, 0, 6500, Element.types.EARTH, "hecaton");
        beast.enableNeighborStats();
        return beast;
    }

    #loadAtlas(){
        return this.#createBeast(230, 0, 0, null, Element.types.EARTH, "atlas", 0.8);
    }

    #loadTifon(){
        return this.#createBeast(100, 5, 25, 10000, Element.types.EARTH, "tifon", undefined, undefined, undefined, undefined, Tifon);
    }

    #loadLightningSpirit(){
        return this.#createBeast(50, 10, 0, 3000, Element.types.ELECTRIC, "lightspirit", 0.65);
    }

    #loadChispas(){
        return this.#createBeast(80, 5, 0, 3500, Element.types.ELECTRIC, "chispas");
    }

    #loadAceleradorDeParticulas(){
        return this.#createBeast(90, 5, 0, 8000, Element.types.ELECTRIC, "acelerador", undefined, AceleradorDeParticulas);
    }

    #loadElefanteElectrico(){
        return this.#createBeast(140, 20, 0, 15000, Element.types.ELECTRIC, "elefante", undefined, PenetrateAttack);
    }

    #loadSeth(){
        return this.#createBeast(125, 15, 10, 7000, Element.types.ELECTRIC, "seth", 0.7, GlobalAttack);
    }

    #loadMaestroDeLasBaratijas(){
        return this.#createBeast(65, 5, 5, 5000, Element.types.ELECTRIC, "maestrobaratijas");
    }

    #loadRelojeroMaestro(){
        return this.#createBeast(50, 5, 5, 5000, Element.types.ELECTRIC, "relojero");
    }

    #loadFenrir(){
        return this.#createBeast(80, 30, 0, 6000, Element.types.ELECTRIC, "fenrir", undefined, undefined, undefined, undefined, Taurox);
    }

    #loadBestiaEnredadera(){
        return this.#createBeast(60, 0, 5, null, Element.types.LIFE, "enredadera");
    }

    #loadArbolSabio(){
        return this.#createBeast(100, 0, 10, null, Element.types.LIFE, "arbolsabio");
    }

    #loadGaia(){
        return this.#createBeast(70, 0, 0, 15000, Element.types.LIFE, "gaia", undefined ,HiddenAttack, undefined, false ,Gaia);
    }

    #loadLeshen(){
        return this.#createBeast(75, 20, 5, 10000, Element.types.LIFE, "leshen", undefined, undefined, undefined, undefined, Leshen);
    }

    #loadNinfa(){
        return this.#createBeast(80, 0, 0, null, Element.types.LIFE, "ninfa");
    }

    #loadAracne(){
        return this.#createBeast(100, 20, 0, 10000, Element.types.DEATH, "aracne", undefined, undefined, undefined, undefined, Aracne);
    }

    #loadHades(){
        return this.#createBeast(135, 1, 0, 3000, Element.types.DEATH, "hades", 0.7, GlobalAttack, AttackInfo.attackTypes.PIERCING);
    }

    #loadBaihu(){
        return this.#createBeast(30, 30, 0, 6000, Element.types.DEATH, "baihu", undefined, VampAttack);
    }

    #loadBloodbath(){
        return this.#createBeast(80, 1, 0, 3500, Element.types.DEATH, "bloodbath", 0.75, Bloodbath);
    }
}
