import BeastCard from "./cards/beastcard.js";
import Element from "../../utility/element.js";
import EntityManager from "../../managers/entitymanager.js";
import RivalInfo from "../../utility/rivalinfo.js";

export default class InventoryData
{
    // Variables de la clase:
    static instance;
    #scene;

    // Se guardan los tags de las bestias aquí
    static tags = {

        //BESTIA: [HP,ATQ,DEF,COOLDOWN,EQUIP,TIER,POSES]
        //ELECTRICO: 0
        LightningSpirit: [50,10,0,3,true,1,true],
        Chispas:  [50,10,0,3,true,1,true],
        AceleradorDeParticulas: [50,10,0,3,true,3,true],
        ElefanteElectrico: [50,10,0,3,true,3,true],
        Seth: [50,10,0,3,true,3,true],
        MaestroDeLasBaratijas: [50,10,0,3,true,1,true],
        RelojeroMaestro: [50,10,0,3,true,2,true],
        Fenrir: [50,10,0,3,true,2,true],
        
        //AGUA: 1
        AquaBlob: [75,10,0,5,true,1,true],
        Sirena: [45,10,5,5,true,2,false],
        BarcoPirata: [55,25,0,5,true,1,false],
        Kraken: [55,25,0,5,true,2,false],
        Leviathan: [55,25,0,5,true,3,false],
        EsponjaDeMar: [55,25,0,5,true,1,false],
        OraculoDeLasMareas: [55,25,0,5,true,3,false],
        HorrorAbisal: [55,25,0,5,true,2,false],
        
        //AIRE: 2,
        SmokePuff: [50,10,5,5,true,1,true],
        Hada: [50,5,10,5,true,1,false],
        Torbellino: [65,10,5,7,true,2,false],
        Grifo: [55,25,0,5,true,2,false],
        Djinn: [55,25,0,5,true,2,false],
        Pegaso: [55,25,0,5,true,1,false],
        Arcangel: [55,25,0,5,true,3,false],
        Querubin: [55,25,0,5,true,3,false],
        
        
        //FUEGO: 3,
        LavaSlime: [50,20,0,5,true,1,true],
        Apolo: [130,40,0,12,false,3,false],
        Cerbero: [75,10,0,4,true,1,false], 
        ElHorno: [55,25,0,5,true,2,false],
        AveFenix: [55,25,0,5,true,1,false],
        LeonDeFuego: [55,25,0,5,true,2,false],
        Taurox: [55,25,0,5,true,3,false],
        Ifrit: [55,25,0,5,true,2,false],

        
        //TIERRA: 4,
        Golem: [70,15,5,8,true,1,true],
        Atlas: [230,0,0,0,false,3,false],
        Hecatonquiros: [50,0,0,6.5,false,3,false],
        Medusa: [40,0,0,5,true,2,false],
        OvejaDePiedra: [55,25,0,5,true,1,false],
        Hydra:[55,25,0,5,true,2,false],
        GargolaDePiedra: [55,25,0,5,true,1,false],
        Tifon: [55,25,0,5,true,3,false],
            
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
        Bloodbath: [80,1,0,3.5,false,2,false]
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
            let index = Element.types[EntityManager.tags[beastName][1]];
            this.beastInventory[index].set(beastName, ["bleh", InventoryData.tags[beastName]]);
            InventoryData.tags[beastName][6] = true;
            this.numActualBeast++;
        });
        
    }
    
    resetInventory()
    {
        this.numActualBeast = 0;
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