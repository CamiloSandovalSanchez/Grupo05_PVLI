import BeastCard from "./cards/beastcard.js";

export default class InventoryData
{
    // Variables de la clase:
    static instance;
    #scene;

    // Se guardan los tags de las bestias aquí
    static tags = Object.freeze({

        //BESTIA: [HP,ATQ,DEF,COOLDOWN,EQUIP,TIER]
        //ELECTRICO: 0
        LightningSpirit: [50,10,0,3,true,1],
        
        //AGUA: 1
        AquaBlob: [75,10,0,5,true,1],
        Sirena: [45,10,5,5,true,1],
        BarcoPirata: [55,25,0,5,true,1],
        
        //AIRE: 2,
        SmokePuff:[50,10,5,5,true,1],
        Hada: [50,5,10,5,true,1],
        Torbellino: [65,10,5,7,true,1],
        
        
        //FUEGO: 3,
        LavaSlime: [50,20,0,5,true,1],
        Apolo: [130,40,0,12,false,3],
        Cerbero: [75,10,0,4,true,1], 

        
        //TIERRA: 4,
        Golem: [70,15,5,8,true,1],
        Atlas: [230,0,0,0,false,2],
        Hecatonquiros: [50,0,0,6.5,false,1],
        Medusa: [40,0,0,5,true,1],
        
        //VIDA: 5,

        //MUERTE: 6,
        Bloodbath: [80,1,0,3.5,false,1]
    });
    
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

        console.log(this.#scene);
        InventoryData.instance = this;


        this.beastInventory = new Map();
        this.toolsInventory = new Map();
    }

    addBeast(bstName, nivelMejora)
    {
        this.beastInventory.set(bstName, [nivelMejora, InventoryData.tags[bstName]]);
        console.log(this.beastInventory.get(bstName));

    }
    showcaseBeasts(xOrigin, yOrigin)
    {
        var xOfst = 0;
        var yOfst = 0;
        var InventContainer = InventoryData.instance.#scene.add.container( xOrigin, yOrigin);
        this.beastInventory.forEach(function(value,key) {
            
            InventContainer.add(new BeastCard(
                InventoryData.instance.#scene, 
                xOrigin+0.18*(xOfst%3), 
                yOrigin+0.3*yOfst, 
                0.8, 
                ("c" + key), 
                0, 
                key, 
                InventoryData.tags[key][5]
            ));
            console.log(xOfst%3 + " " + yOfst);

            if (xOfst%3 == 2) ++yOfst;
            ++xOfst;
        });

        return InventContainer;
    }
}