import DropZone from "./dropzone.js";
import DraggableBeastCard from "../draggablesprites/draggablebeastcard.js";
import Pentagon from "../../combat/pentagon.js";
import EntityManager from "../../managers/entitymanager.js";
import InventoryData from "../logicinventory/inventorydata.js";
import BeastCard from "../logicinventory/cards/beastcard.js";
import SpriteContainer from "../../render/spritecontainer.js";

export default class PentagonSelector extends DropZone 
{
    // Variables de la clase:
    #pentagon;
    #targetPosition;

    setTargetPosition(targetPosition)
    {
        if (targetPosition >= 1 && targetPosition <= 5) this.#targetPosition = targetPosition;
        else console.error("Se ha intentado establecer la posición de un PentagonSelector siendo incorrecta");
    }
    getTargetPosition()
    {
        return this.#targetPosition;    
    }

    constructor(scene, x, y, dropzoneTexture, dropzoneFrame, xObj, yObj, targetPosition)
    {
        super(scene, x, y, dropzoneTexture, dropzoneFrame);
        
        //if (pentagon instanceof Pentagon) this.#pentagon = pentagon;
        //else throw new TypeError("Se ha introducido en la constructora de PentagonSelector el parámetro \"pentagon\" sin ser instancia de Pentagon");

        this.setTargetPosition(targetPosition);

        this.xObj = xObj;
        this.yObj = yObj;

        this.activeCard = null;
        this.cardX = x/800;
        this.cardY = y/600;
        this.sceneBst = scene;
    }

    whenDropped(infoObject)
    {
        if (infoObject.object instanceof DraggableBeastCard) // carta de bestia
        {
            //this.#pentagon.setBeast(null, this.#targetPosition - 1);

            if(this.activeCard != null)this.activeCard.destroy();
            this.activeCard = new BeastCard(this.scene, this.cardX/2, this.cardY/2, 1, ("c" + infoObject.beastName), 0, infoObject.beastName, infoObject.tier);
            this.activeCard.setDraggeable(false);
            
            super.changeBG(infoObject.backName);

            var invent = new InventoryData(this.sceneBst);
            var beast = invent.setBeastPlayer(infoObject.beastName, this.#targetPosition - 1);
            beast.getSpriteObj().parentContainer.setVisible(false);
            const stats = beast.getStats();
            const mejora = invent.getMejoraBestia(infoObject.beastName);

            this.scene.assingPlayerBeastPos(beast.getSprite(), this.#targetPosition - 1);
            this.scene.createBeastInfoPanel(
                infoObject.beastName,
                stats.health + mejora.vida,
                stats.attack + mejora.ataque,
                stats.defense + mejora.defensa,
                InventoryData.tags[infoObject.beastName][3],
                InventoryData.tags[infoObject.beastName][4],
                InventoryData.tags[infoObject.beastName][5]
            );
            infoObject.object.goBackAfterDrop();

            beast.destroy();
        }
        // else if (infoObject.object instanceof DraggableEquipmentCard) // carta de equipamiento
    }
}
