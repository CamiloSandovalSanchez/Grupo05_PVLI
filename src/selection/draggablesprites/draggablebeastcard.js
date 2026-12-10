import DraggableSprite from "./draggablesprite.js";
import Element from "../../utility/element.js"

export default class DraggableBeastCard extends DraggableSprite
{
    // Variables de la clase:
    #tier;
    #beastName;
    #backName;

    constructor(scene, x, y, scale, texture, beastName, backName, tier)
    {
        super(scene, x, y, scale, texture, null);

        //if (Element.CheckForElement(element) instanceof Element) this.#element = element;
        //else throw new TypeError("Se ha llamado a la constructora de DraggableBeastCard con el parámetro \"element\" incorrecto.");

        this.#beastName = beastName;
        this.#backName = backName;
        this.#tier = tier;
    }

    readInfo()
    {
        return {object: this, beastName: this.#beastName, backName: this.#backName, tier: this.#tier}
    }
}