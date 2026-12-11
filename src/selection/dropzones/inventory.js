import DropZone from "./dropzone.js";
import Element from "../../utility/element.js";
import SpriteContainer from "../../render/spritecontainer.js";
import DraggableSprite from "../draggablesprites/draggablesprite.js";
import InventoryData from "../logicinventory/inventorydata.js";

export default class Inventory extends DropZone
{
    // Variables de la clase:
    #viewableHeight; // Altura del inventario que se podrá ver.
    #spaceBetweenObjects; // Distancia horizontal entre un objeto y otro en las filas

    #inventoryObj;
    #inventoryData;

    // Constructora de la clase: elementsSpriteSheet contiene los 7 iconos de los elementos en el orden que aparecen en Element.js
    constructor(scene, x, y, inventoryBackgroundTexture, inventoryBackgroundFrame, elementsSpriteSheet, viewableHeight, spaceBetweenObjects)
    {
        super(scene, x, y, inventoryBackgroundTexture, inventoryBackgroundFrame);

        if (viewableHeight < 0 || viewableHeight > this.getHeight()) throw new TypeError("Constructora de Inventory viewableHeight es imposible");
        else this.#viewableHeight = viewableHeight;

        this.#spaceBetweenObjects = spaceBetweenObjects

        // Creación de las filas de los elementos.
        // Se interpreta la fila de los elementos por el mismo en el que aparecen en Elements.types:
        // 0 -> electric
        // 1 -> water
        // 2 -> fire
        // 3 -> air
        // 4 -> earth
        // 5 -> life
        // 6 -> death
        // Se presume elementsSpriteSheet ordenada de esta forma.
        elementsSpriteSheet = scene.textures.get(elementsSpriteSheet);
        /*let frame = elementsSpriteSheet.get(0);
        for(let i = 0; i < this.#rows.length; i++)
        {
            this.#rows[i] = new SpriteContainer(scene, 
                                                -this.getWidth()/2 + frame.width/2, 
                                                -this.getHeight()/2 + frame.height*(1/2 + 2*i),
                                                elementsSpriteSheet,
                                                i);
            this.add(this.#rows[i]);
        }*/

        
        this.#inventoryData = new InventoryData(scene);
        this.#inventoryObj
    }
    addBeast(bstName, nivelMejora)
    {
        this.#inventoryData.addBeastInventory(bstName, nivelMejora);

    }
    showcaseBeasts(xOrigin, yOrigin, scale = 1)
    {
        let bestias = this.#inventoryData.getActualBeasts();
        this.bg1Width = 800*0.1*6*1.25*scale;
        this.bg1Height = 600*0.18*bestias+1.4*1.25*scale;
        this.bgRect1 = this.scene.add.rectangle(
            (xOrigin-0.08)*800, 
            yOrigin*600, 
            this.bg1Width, 
            this.bg1Height, 
            0x240032, 
            1
        ).setOrigin(0,0);

        
        this.#inventoryObj = this.#inventoryData.showcaseBeasts(xOrigin,yOrigin,scale);
        this.initialY = this.#inventoryObj.y;

        
        this.bgRect1.setInteractive({useHandCursor: true});
        this.bgRect1.on('wheel', (puntero) => {

            var nuevaY = this.#inventoryObj.y + puntero.deltaY*(-0.5);

            if((nuevaY < this.initialY) && (nuevaY > this.initialY - this.bg1Height))
            {
                this.#inventoryObj.y += puntero.deltaY*(-0.5);
            }
        });
    }
    whenDropped(infoObject)
    {
        this.addObject(Element.CheckForElement(infoObject.element).getType(), infoObject.object)
    }

    addObject(element, object)
    {
        if (object instanceof DraggableSprite)
        {
            object.onDropZoneLand(this.deleteObject); // hace que se ejecute el registro de onDropZoneLand al final de las llamadas de eventos.
            // Es necesario ya que whenDropped se ejecuta en el evento "drop" de phaser, escuchado por dropzone.js, que va antes que el "dragend", escuchado por draggablesprite.js, haciendo que se añada y borre de inmediato.
            // La solución es esta, consiguiendose registrar sin que se ejecute deleteObject hasta que caiga en una nueva zona.
            //object.setPosition(this.#rows[element].list[this.#rows[element].length - 1].x + this.#spaceBetweenObjects + object.displayWidth/2, 0);
            //this.#rows[element].add(object);
        }
    }


    deleteObject(object)
    {
        console.log("TENGO QUE BORRRA OH DEAM");
    }
}