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

        //LightningSpirit: [50,10,0,3,true,1,true],
        
        //AGUA: 1
        //AquaBlob: [75,10,0,5,true,1,true],
        //Sirena: [45,10,5,5,true,2,false],
        //BarcoPirata: [55,25,0,5,true,1,false],
        Kraken: [55,25,0,5,true,2,false],
        Leviathan: [55,25,0,5,true,3,false],
        EsponjaDeMar: [55,25,0,5,true,1,false],
        OraculoDeLasMareas: [55,25,0,5,true,3,false],
        HorrorAbisal: [55,25,0,5,true,2,false],
        
        //AIRE: 2,
        //SmokePuff: [50,10,5,5,true,1,true],
        //Hada: [50,5,10,5,true,1,false],
        //Torbellino: [65,10,5,7,true,2,false],
        Grifo: [55,25,0,5,true,2,false],
        Djinn: [55,25,0,5,true,2,false],
        Pegaso: [55,25,0,5,true,1,false],
        Arcangel: [55,25,0,5,true,3,false],
        Querubin: [55,25,0,5,true,3,false],
        
        
        //FUEGO: 3,
        //LavaSlime: [50,20,0,5,true,1,true],
        //Apolo: [130,40,0,12,false,3,false],
        //Cerbero: [75,10,0,4,true,1,false], 
        ElHorno: [55,25,0,5,true,2,false],
        AveFenix: [55,25,0,5,true,1,false],
        LeonDeFuego: [55,25,0,5,true,2,false],
        Taurox: [55,25,0,5,true,3,false],
        Ifrit: [55,25,0,5,true,2,false],

        
        //TIERRA: 4,
        //Golem: [70,15,5,8,true,1,true],
        //Atlas: [230,0,0,0,false,3,false],
        //Hecatonquiros: [50,0,0,6.5,false,3,false],
        Medusa: [40,0,0,5,true,2,false],
        OvejaDePiedra: [55,25,0,5,true,1,false],
        Hydra:[55,25,0,5,true,2,false],
        GargolaDePiedra: [55,25,0,5,true,1,false],
        Tifon: [55,25,0,5,true,3,false],
        
        LightningSpirit: [50,10,0,3,true,InventoryData.tiers.LightningSpirit,true],
        Chispas:  [50,10,0,3,true,1,true],
        AceleradorDeParticulas: [50,10,0,3,true,3,true],
        ElefanteElectrico: [50,10,0,3,true,3,true],
        Seth: [50,10,0,3,true,3,true],
        MaestroDeLasBaratijas: [50,10,0,3,true,1,true],
        RelojeroMaestro: [50,10,0,3,true,2,true],
        Fenrir: [50,10,0,3,true,2,true],
        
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
        BestiaEnredadera: [55,25,0,5,true,1,false],
        ArbolSabio: [55,25,0,5,true,2,false],
        Gaia: [55,25,0,5,true,3,false],
        Leshen: [55,25,0,5,true,2,false],
        Ninfa: [55,25,0,5,true,3,false],

        //MUERTE: 6,
        Aracne: [55,25,0,5,true,3,false],
        Hades: [55,25,0,5,true,3,false],
        Baihu: [55,25,0,5,true,1,false],
        Wendigo: [55,25,0,5,true,3,false],
        Bloodbath: [80,1,0,3.5,false,InventoryData.tiers.Bloodbath,false]
    };
    static INVERSEtags = Object.freeze([

        "LightningSpirit", "Chispas", "AceleradorDeParticulas", "ElefanteElectrico", "Seth",
        "MaestroDeLasBaratijas", "RelojeroMaestro", "Fenrir",
        //AGUA: 1
        "AquaBlob", "Sirena", "BarcoPirata", "Kraken", "Leviathan",
        "EsponjaDeMar", "OraculoDeLasMareas", "HorrorAbisal", 
        //AIRE: 2,
        "SmokePuff", "Hada", "Torbellino", "Grifo", "Djinn",
        "Pegaso", "Arcangel", "Querubin",
        //FUEGO: 3,
        "LavaSlime", "Apolo", "Cerbero",  "ElHorno", "AveFenix",
        "LeonDeFuego", "Taurox", "Ifrit",
        //TIERRA: 4,
        "Golem", "Atlas", "Hecatonquiros", "Medusa", "OvejaDePiedra",
        "Hydra", "GargolaDePiedra", "Tifon",  
        //VIDA: 5,
        "BestiaEnredadera", "ArbolSabio", "Gaia", "Leshen", "Ninfa",
        //MUERTE: 6,
        "Aracne", "Hades", "Baihu", "Wendigo", "Bloodbath"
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

        this.playerPentagonInfo = new RivalInfo(scene, null, "Janitor", 'LightningSpirit', 'SmokePuff', 'LavaSlime', 'Golem', 'AquaBlob')

        this.beastInventory = [new Map(), new Map(), new Map(), new Map(), new Map(), new Map(), new Map()];
        this.toolsInventory = new Map();

        this.numActualBeast = 5;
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
    getActualBeasts()
    {
        return this.numActualBeast;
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
        InventoryData.tags[bstName][6] = true;
        this.numActualBeast++;
        
    }
    addEveryBeast()
    {
        InventoryData.INVERSEtags.forEach(beastName => { 
            console.log(beastName)
            let index = Element.types[EntityManager.tags[beastName][1]];
            this.beastInventory[index].set(beastName, ["bleh", InventoryData.tags[beastName]]);
            InventoryData.tags[beastName][6] = true;
            this.numActualBeast++;
        });
        
    }
    
    resetInventory()
    {
        this.numActualBeast = 0;
        this.resetMejoras();
        for (let i = 0; i < 7; ++i)
        {
            this.beastInventory[i].clear();
        }
        
        this.playerPentagonInfo = new RivalInfo(this.scene, null, "Janitor", 'LightningSpirit', 'SmokePuff', 'LavaSlime', 'Golem', 'AquaBlob')

        this.addBeastInventory("SmokePuff", "bleh");
        this.addBeastInventory("LightningSpirit", "bleh");
        this.addBeastInventory("AquaBlob", "bleh");
        this.addBeastInventory("Golem", "bleh");
        this.addBeastInventory("LavaSlime", "bleh");
        this.numActualBeast = 5;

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
