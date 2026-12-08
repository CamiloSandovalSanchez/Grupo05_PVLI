export default class DraggableSprite extends Phaser.GameObjects.Sprite
{
    // Variables de la clase:
    #ghostImage = null; // Imagen fantasma que se dejará atras al recoger el sprite
    #eventTarget = new EventTarget();

    #xDisplacementWhenGrabbed = 0; // float que hace que al desplazar el sprite con el mouse se quede centrado en este.
    #yDisplacementWhenGrabbed = 0; // ""
    #lastDropZone = null; // Variable que guarda la última dropZone sobre la que se nos ha soltado
    #currentDropZone = null; // Variable que indica la última dropZone sobre la que hemos entrado. Null si no estamos sobre ninguna.
    #overzonesCounter = 0; // Contador sobre las zonas que estamos encima. Evita errores en caso de que nos pongamos encima de varias DropZone.

    constructor(scene, x, y, scale, texture, frame)
    {
        super(scene, x, y, texture, frame);
        scene.add.existing(this);
        this.setScale(scale);
        let sceneW = this.scene.sys.game.config.width;
        let sceneH = this.scene.sys.game.config.height;
        this.x = x*sceneW;
        this.y = y*sceneH;

        // Crear el sprite
        this.constDispSize = [200*scale, 200*scale*this.height/this.width];
        this.setDisplaySize(this.constDispSize[0],this.constDispSize[1]);
        this.setAlpha(0.01);

        this.setInteractive({useHandCursor: true});
        scene.input.setDraggable(this);

        // Al cogerse
        this.on('dragstart', (pointer, dragX, dragY) =>
        {
            //let worldPoint = this.getWorldTransformMatrix().transformPoint(0, 0);
            //let myX = worldPoint.x;
            //let myY = worldPoint.y;
            let myX = this.x;
            let myY = this.y;


            this.#ghostImage = this.scene.add.image(this.x, this.y, this.texture.key, this.frame.name).setOrigin(this.x,this.y);
            this.#ghostImage.setAlpha(0.3);
            this.#ghostImage.setScale(scale);
            this.#ghostImage.setDisplaySize(this.constDispSize[0],this.constDispSize[1]);

            //this.#xDisplacementWhenGrabbed = pointer.x - myX;
            //this.#yDisplacementWhenGrabbed = pointer.y - myY;
            //this.setPosition(pointer.x, pointer.y);
        }      );

        // Al moverse
        this.on('drag', (pointer, dragX, dragY) => 
        {
            this.setPosition(dragX /*+ this.#xDisplacementWhenGrabbed*/, dragY /*+ this.#yDisplacementWhenGrabbed*/);
        }      );

        // Al entrar sobre una dropZone
        this.on('dragenter', (pointer, target) => 
        {
            ++this.#overzonesCounter;
            this.#currentDropZone = target; // registrar zona actual
        }      );

        // Al salir de una dropZone
        this.on('dragleave', (pointer, target) => 
        {
            --this.#overzonesCounter;
            if (this.#overzonesCounter === 0) this.#currentDropZone = null; // dejar la zona actual vacia
            else
            {
                // estamos sobre 2 dropzones o más, acabamos de salir de una, registramos sobre la que estemos ahora
                this.once('dragover', (pointer, target) =>
                {
                    this.#currentDropZone = target;
                }        );
            }
        }      );

        // Al soltarse. Dropped indica si ha caido sobre una zona.
        this.on('dragend', (pointer, dragX, dragY, dropped) => 
        {
            // Reinicio de la posición del sprite
            if (!dropped) // si se solto en cualquier parte y no en una zona
            {
                this.setPosition(this.#ghostImage.x, this.#ghostImage.y); // devolverla a su posición original
            }
            else // se solto en una nueva zona
            {
                // Enviar el evento del cambio
                this.#eventTarget.dispatchEvent(new CustomEvent("onDropZoneLand", { detail: {DraggableSprite: this, DropZone: this.#currentDropZone} }))
                
                // Registrar la nueva DropZone.
                this.#lastDropZone = this.#currentDropZone;
            }

            // Se borra la imagen fantasma
            if (this.#ghostImage) // si es distinta de null
            {
                this.#ghostImage.destroy();
                this.#ghostImage = null;
            }
        }                  );
    }

    goBackAfterDrop(){this.setPosition(this.#ghostImage.x, this.#ghostImage.y);}

    // Método abstracto para leer información del sprite arrastrado al soltarlo.
    // Las clases hijas lo rellenarán.
    // [!] Una de las cosas que hay que enviar será el propio objeto, con la ID de {object: }
    readInfo()
    {
        console.error("Se ha preguntado el readInfo() no implementado de un DraggableSprite");
    }

    // Evento que se lanza cuando el DraggableSprite se suelta sobre una nueva DropZone.
    // Recibe un callback con parámetro de entrada event.detail (un objeto clase DraggableSprite).
    onDropZoneLand(callback)
    {
        console.log(this.#currentDropZone);
        console.log(this.#lastDropZone);
        if (this.#currentDropZone === this.#lastDropZone) this.#eventTarget.addEventListener("onDropZoneLand", (event) => {callback(event.detail)});
    }

    
}