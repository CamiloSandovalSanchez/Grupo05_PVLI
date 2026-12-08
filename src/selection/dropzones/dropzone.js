import DraggableSprite from "../draggablesprites/draggablesprite.js";

export default class DropZone extends Phaser.GameObjects.Container
{
    // Variables de la clase
    #dropzoneSprite;
    #dropzone;

    constructor(scene, x, y, dropzoneTexture, dropzoneFrame)
    {
        super(scene, x, y);
        this.scene.add.existing(this);

        // Creación de las texturas del objeto y añadirlas al container.
        this.#dropzoneSprite = this.scene.add.image(0, 0, dropzoneTexture, dropzoneFrame);
        this.#dropzoneSprite.setAlpha(0.5);
        this.add(this.#dropzoneSprite);

        // Creación de la drop zone.
        this.#dropzone = scene.add.zone(0, 0, this.#dropzoneSprite.width, this.#dropzoneSprite.height).setRectangleDropZone(this.#dropzoneSprite.width, this.#dropzoneSprite.height);
        this.add(this.#dropzone);
        this.scene.input.on('drop', (pointer, gameObject, dropZone) =>
        {
            if (dropZone === this.#dropzone)
            {
                if (gameObject instanceof DraggableSprite) 
                {
                    gameObject.setPosition(this.#dropzoneSprite.x + this.x, this.#dropzoneSprite.y + this.y); // posicionar donde el sprite de la DropZone.
                    this.whenDropped(gameObject.readInfo())
                }
            }
        }                  );

    }

    // Método abstracto para lidiar con el objeto de información una vez se suelte un DraggableSprite sobre la zona.
    // Las clases hijas deberán rellenarlo. Se 
    whenDropped(infoObject)
    {
        console.error("Se ha llamado al whenDropped de una DropZone no implementado.")
    }

    getWidth()
    {
        return this.#dropzoneSprite.width;
    }

    getHeight()
    {
        return this.#dropzoneSprite.height;
    }

    setDropZonePosition(x, y)
    {
        this.#dropzone.setPosition(x, y);
        this.#dropzoneSprite.setPosition(x, y);
    }

    changeBG(textName)
    {   
        this.#dropzoneSprite.destroy();
        this.#dropzoneSprite = this.scene.add.image(0, 0, textName, null);
        this.#dropzoneSprite.setAlpha(0.5);
        this.add(this.#dropzoneSprite);
    }
}