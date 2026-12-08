import DropZone from "./dropzone.js";
import DraggableBeastCard from "../draggablesprites/draggablebeastcard.js";
import Pentagon from "../../combat/pentagon.js";
import EntityManager from "../../managers/entitymanager.js";
import InventoryData from "../logicinventory/inventorydata.js";
import BeastCard from "../logicinventory/cards/beastcard.js";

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

    constructor(scene, x, y, dropzoneTexture, dropzoneFrame, pentagon, targetPosition)
    {
        super(scene, x, y, dropzoneTexture, dropzoneFrame);
        
        if (pentagon instanceof Pentagon) this.#pentagon = pentagon;
        else throw new TypeError("Se ha introducido en la constructora de PentagonSelector el parámetro \"pentagon\" sin ser instancia de Pentagon");

        this.setTargetPosition(targetPosition);

        this.activeCard = null;
        this.cardX = x/800;
        this.cardY = y/600;
    }

    whenDropped(infoObject)
    {
        if (infoObject.object instanceof DraggableBeastCard) // carta de bestia
        {
            this.#pentagon.setBeast(null, this.#targetPosition - 1);

            console.log(infoObject);
            if(this.activeCard != null)this.activeCard.destroy();
            this.activeCard = new BeastCard(this.scene, this.cardX/2, this.cardY/2, 1, ("c" + infoObject.beastName), 0, infoObject.beastName, infoObject.tier);
            this.activeCard.setDraggeable(false);
            
            super.changeBG(infoObject.backName);

            var invent = new InventoryData(this.scene);
            invent.setBeastPlayer(infoObject.beastName, this.#targetPosition - 1);
            this.#pentagon.setBeast(invent.getBeastPlayer(this.#targetPosition - 1), this.#targetPosition - 1);

            infoObject.object.goBackAfterDrop();
        }
        // else if (infoObject.object instanceof DraggableEquipmentCard) // carta de equipamiento
    }
}