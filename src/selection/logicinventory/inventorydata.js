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
        
        //AGUA: 1
        AquaBlob: [75,10,0,5,true,1,true],
        Sirena: [45,10,5,5,true,1,false],
        BarcoPirata: [55,25,0,5,true,1,false],
        
        //AIRE: 2,
        SmokePuff: [50,10,5,5,true,1,true],
        Hada: [50,5,10,5,true,1,false],
        Torbellino: [65,10,5,7,true,1,false],
        
        
        //FUEGO: 3,
        LavaSlime: [50,20,0,5,true,1,true],
        Apolo: [130,40,0,12,false,3,false],
        Cerbero: [75,10,0,4,true,1,false], 

        
        //TIERRA: 4,
        Golem: [70,15,5,8,true,1,true],
        Atlas: [230,0,0,0,false,2,false],
        Hecatonquiros: [50,0,0,6.5,false,1,false],
        Medusa: [40,0,0,5,true,1,false],
        
        //VIDA: 5,

        //MUERTE: 6,
        Bloodbath: [80,1,0,3.5,false,1,false]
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
        for (let i = 0; i < 7; ++i)
        {
            this.beastInventory[i].clear();
        }
        this.playerPentagonInfo = new RivalInfo(this.scene, null, "Janitor", null, null, null, null, null)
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