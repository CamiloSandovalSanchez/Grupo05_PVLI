import BeastCard from "./cards/beastcard.js";
import Element from "../../utility/element.js";
import EntityManager from "../../managers/entitymanager.js";
import RivalInfo from "../../utility/rivalinfo.js";

export default class InventoryData
{
    // Variables de la clase:
    static instance;
    #scene;
    #mejorasBestias = new Map();
    #bancosUsados = new Set();

    static mejoras = Object.freeze({
        vida: {aumento: 10, coste: 1, texto: '+10 Vida'},
        ataque: {aumento: 5, coste: 2, texto: '+5 Ataque'},
        defensa: {aumento: 5, coste: 3, texto: '+5 Defensa'}
    });

    // Reparto completo: 16 criaturas por tier. No todas están disponibles como recompensa.
    static tiers = Object.freeze({
        // AGUA
        AquaBlob: 1,
        Kraken: 2,
        BarcoPirata: 1,
        OraculoDeLasMareas: 3,
        HorrorAbisal: 2,
        Sirena: 2,
        Leviathan: 3,
        EsponjaDeMar: 1,
        // FUEGO
        LavaSlime: 1,
        Cerbero: 1,
        ElHorno: 2,
        LeonDeFuego: 2,
        Taurox: 3,
        Ifrit: 2,
        Apolo: 3,
        // AIRE
        SmokePuff: 1,
        Grifo: 2,
        Djinn: 2,
        Pegaso: 1,
        Hada: 1,
        Arcangel: 3,
        Querubin: 3,
        Torbellino: 2,
        // TIERRA
        Golem: 1,
        OvejaDePiedra: 1,
        Hydra: 2,
        Medusa: 2,
        GargolaDePiedra: 1,
        Hecatonquiros: 3,
        Atlas: 3,
        Tifon: 3,
        // ELÉCTRICO
        LightningSpirit: 1,
        Chispas: 1,
        AceleradorDeParticulas: 3,
        ElefanteElectrico: 3,
        Seth: 3,
        MaestroDeLasBaratijas: 1,
        RelojeroMaestro: 2,
        Fenrir: 2,
        // VIDA
        BestiaEnredadera: 1,
        ArbolSabio: 2,
        Gaia: 3,
        Leshen: 2,
        Ninfa: 3,
        // MUERTE
        Aracne: 3,
        Hades: 3,
        Baihu: 1,
        Bloodbath: 2
    });

    // Se guardan los tags de las bestias aquí
    static tags = {

        //BESTIA: [HP,ATQ,DEF,COOLDOWN,EQUIP,TIER,POSES]
        //ELECTRICO: 0
        LightningSpirit: [50,10,0,3,true,InventoryData.tiers.LightningSpirit,true],
        
        //AGUA: 1
        AquaBlob: [75,10,0,5,true,InventoryData.tiers.AquaBlob,true],
        Sirena: [45,10,5,5,true,InventoryData.tiers.Sirena,false],
        BarcoPirata: [55,25,0,5,true,InventoryData.tiers.BarcoPirata,false],
        
        //AIRE: 2,
        SmokePuff: [50,10,5,5,true,InventoryData.tiers.SmokePuff,true],
        Hada: [50,5,10,5,true,InventoryData.tiers.Hada,false],
        Torbellino: [65,10,5,7,true,InventoryData.tiers.Torbellino,false],
        
        
        //FUEGO: 3,
        LavaSlime: [50,20,0,5,true,InventoryData.tiers.LavaSlime,true],
        Apolo: [130,40,0,12,false,InventoryData.tiers.Apolo,false],
        Cerbero: [75,10,0,4,true,InventoryData.tiers.Cerbero,false],

        
        //TIERRA: 4,
        Golem: [70,15,5,8,true,InventoryData.tiers.Golem,true],
        Atlas: [230,0,0,0,false,InventoryData.tiers.Atlas,false],
        Hecatonquiros: [50,0,0,6.5,false,InventoryData.tiers.Hecatonquiros,false],
        Medusa: [40,0,0,5,true,InventoryData.tiers.Medusa,false],
        
        //VIDA: 5,

        //MUERTE: 6,
        Bloodbath: [80,1,0,3.5,false,InventoryData.tiers.Bloodbath,false]
    };
    static INVERSEtags = Object.freeze([

        "LightningSpirit",
        //AGUA: 1
        "AquaBlob", "Sirena", "BarcoPirata",
        //AIRE: 2,
        "SmokePuff", "Hada", "Torbellino",
        //FUEGO: 3,
        "LavaSlime", "Apolo", "Cerbero", 
        //TIERRA: 4,
        "Golem", "Atlas", "Hecatonquiros", "Medusa",
        //VIDA: 5,

        //MUERTE: 6,
        "Bloodbath"
    ]);
    
    // Las exceciones ya son controladas a la hora de tratar de crear una bestia asi que no son necesarias en este manager
    constructor(scene)
    {
       if (InventoryData.instance) {
            InventoryData.instance.#scene = scene;
            return InventoryData.instance;
        }
        
        // Todo el código del constructor aquí
        if (scene instanceof Phaser.Scene) this.#scene = scene;
        else console.error("Constructora de InventorData llamada con parámetro scene inválido. Funcionará mal");

        //console.log(this.#scene);
        InventoryData.instance = this;

        this.playerPentagonInfo = new RivalInfo(scene, null, "Janitor", null, null, null, null, null)

        this.beastInventory = [new Map(), new Map(), new Map(), new Map(), new Map(), new Map(), new Map()];
        this.toolsInventory = new Map();
    }

    setBeastPlayer(bstName, pentagonPos)
    {
        this.playerPentagonInfo.changeSceneForBuild(this.#scene);
        this.playerPentagonInfo.setBeast(bstName, pentagonPos);
        return this.playerPentagonInfo.buildBeastForPos(pentagonPos);
    }
    getPlayerInfo()
    {
        return this.playerPentagonInfo;
    }
    getBeastPlayer(pentagonPos)
    {
        return this.playerPentagonInfo.getBeast(pentagonPos);
    }

    getBestiasParaMejorar() {
        return this.beastInventory.flatMap(fila => [...fila.keys()]);
    }

    getMejoraBestia(nombre) {
        return {...(this.#mejorasBestias.get(nombre) ?? {vida: 0, ataque: 0, defensa: 0, compras: 0})};
    }

    getCosteMejora(nombre, tipo) {
        if (!Object.hasOwn(InventoryData.mejoras, tipo)) return null;
        return InventoryData.mejoras[tipo].coste + this.getMejoraBestia(nombre).compras;
    }

    bancoUsado(id) {
        return this.#bancosUsados.has(id);
    }

    resetMejoras() {
        this.#mejorasBestias.clear();
        this.#bancosUsados.clear();
    }

    comprarMejora(nombre, tipo, aura, bancoId) {
        if (!bancoId || this.bancoUsado(bancoId)) {
            return {ok: false, mensaje: 'Ya has usado este banco.'};
        }
        if (!this.beastInventory.some(fila => fila.has(nombre)) || !Object.hasOwn(InventoryData.mejoras, tipo)) {
            return {ok: false, mensaje: 'Selecciona una bestia y una mejora válidas.'};
        }
        const coste = this.getCosteMejora(nombre, tipo);
        if (!Number.isFinite(aura?.almas) || aura.almas < coste) {
            return {ok: false, mensaje: 'No tienes almas suficientes.'};
        }
        const mejora = this.getMejoraBestia(nombre);
        mejora[tipo] += InventoryData.mejoras[tipo].aumento;
        mejora.compras++;
        aura.almas -= coste;
        this.#mejorasBestias.set(nombre, mejora);
        this.#bancosUsados.add(bancoId);
        return {ok: true, coste, mensaje: `${InventoryData.mejoras[tipo].texto} para ${nombre}.`};
    }

    // Se llama una vez sobre las bestias recién creadas, antes de sus habilidades.
    aplicarMejorasEquipo() {
        for (let i = 0; i < 5; i++) {
            const bestia = this.playerPentagonInfo.getBeast(i);
            if (!bestia) continue;
            const mejora = this.getMejoraBestia(this.playerPentagonInfo.getBeastName(i + 1));
            if (mejora.compras === 0) continue;
            const stats = bestia.getStats();
            bestia.setInitialStats(stats.health + mejora.vida, stats.attack + mejora.ataque, stats.defense + mejora.defensa);
        }
    }
    addBeastInventory(bstName, nivelMejora)
    {
        console.log(bstName)
        let index = Element.types[EntityManager.tags[bstName][1]];
        this.beastInventory[index].set(bstName, [nivelMejora, InventoryData.tags[bstName]]);
        console.log(index)
        InventoryData.tags[bstName][6] = true;
        
    }
    resetInventory()
    {
        this.resetMejoras();
        for (let i = 0; i < 7; ++i)
        {
            this.beastInventory[i].clear();
        }
        this.playerPentagonInfo = new RivalInfo(this.#scene, null, "Janitor", null, null, null, null, null)
        this.addBeastInventory("SmokePuff", "bleh");
        this.addBeastInventory("LightningSpirit", "bleh");
        this.addBeastInventory("AquaBlob", "bleh");
        this.addBeastInventory("Golem", "bleh");
        this.addBeastInventory("LavaSlime", "bleh");

    }
    showcaseBeasts(xOrigin, yOrigin, scale = 1)
    {
        var xOfst = 0;
        var yOfst = 0;
        var InventContainer = InventoryData.instance.#scene.add.container( xOrigin, yOrigin);
        for (let i = 0; i < 7; ++i)
            {
                this.beastInventory[i].forEach(function(value,key) {

                    InventContainer.add(new BeastCard(
                        InventoryData.instance.#scene, 
                        xOrigin+0.1*(xOfst%3)*1.25*scale, 
                        yOrigin+0.18*yOfst*1.25*scale, 
                        scale, 
                        ("c" + key), 
                        0, 
                        key, 
                        InventoryData.tags[key][5]
                    ));
                
                    if (xOfst%3 == 2) ++yOfst;
                    ++xOfst;
                });
                xOfst = 0;
                ++yOfst;

                console.log(this.beastInventory[i]);
            }

        return InventContainer;
    }
}
