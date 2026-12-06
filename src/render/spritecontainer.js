export default class SpriteContainer extends Phaser.GameObjects.Container
{
    // Variables de la clase:
    #sprite;
    #currentAnim;//Variable que almacena el tween de animacion actual que se va a ejecutar

    constructor(scene, x, y, scale, texture, frame)
    {
        //console.log(scene);
        super(scene, 0, 0);
        scene.add.existing(this);
        this.setScale(scale);
        let sceneW = this.scene.sys.game.config.width;
        let sceneH = this.scene.sys.game.config.height;
        this.x = x*sceneW;
        this.y = y*sceneH;

        // Crear el sprite
        this.#sprite = scene.add.sprite(0, 0, texture, frame);
        this.constDispSize = [200*scale, 200*scale*this.#sprite.height/this.#sprite.width];
        this.#sprite.setDisplaySize(this.constDispSize[0],this.constDispSize[1]);

        // Añadirlo a nuestro contenedor
        this.add(this.#sprite); 
        //this.setVisible(false);

        this.textureForAnim = texture;
        //console.log(this.#sprite.texture.key);
    }

    flipX(bool)
    {
        this.#sprite.flipX = bool;
    }

    preUpdate(t, dt){
        if (this.textureForAnim == 'janitorSheet'){
            this.#sprite.play("janitor_idle", true);
            //console.log(this.textureForAnim);
        }
    }


    deathAnimation()
    {
        this.#sprite.setTint(0xffff0000); // tinta el sprite de rojo
    }
    hurtAnimation(currentTime)
    {
        let calculated = currentTime-1000*Math.floor(currentTime/1000);
        if(calculated == 999) {

            //console.log("soy hurt");
            
            let posObj = this.#sprite.x + 15*(this.#sprite.flipX ? 1 : -1);
		    this.#currentAnim = this.scene.tweens.add({
			    targets: this.#sprite,
				x: posObj,
				y: -8,
                tint: 0xff0000,
				duration: 400,
				ease: 'Sine.easeInOut',
				yoyo: true,
				
		    });
        }
    }
    attackAnimation(currentTime)
    {
        let calculated = currentTime-1000*Math.floor(currentTime/1000);
        if(calculated == 999) {
            
            //console.log("soy attack");

            let posObj = this.#sprite.x + 25*(this.#sprite.flipX ? -1 : 1);
		    this.#currentAnim = this.scene.tweens.add({
			    targets: this.#sprite, 
				x: posObj,
				y: '-=10',
				duration: 400,
				ease: 'Sine.easeInOut',
				yoyo: true,  
		    });
            this.#currentAnim.play();
        }
    }
    idleAnimation(currentTime)
    {
        let calculated = currentTime-1000*Math.floor(currentTime/1000);
        if(calculated == 999) {

            //console.log("soy idle");

		    this.#currentAnim = this.scene.tweens.add({
		    	targets: this.#sprite,
		    	scale: '*=0.95',
		    	y: 2,
		    	duration: calculated*1,
		    	ease: 'linear',
		    	yoyo: true, 
                x: 0
		    });
            this.#currentAnim.play();
        }
    }
    flipCard(facingUp){
        if (facingUp){
            this.#sprite.setVisible(true);
		    this.#currentAnim = this.scene.tweens.add({
			    targets: this.#sprite,
                delay: 400,
				displayWidth: this.constDispSize[0],
				duration: 400,
				ease: 'Sine.easeInOut',
				yoyo: false,
				
		    });
        }
        else{
		    this.#currentAnim = this.scene.tweens.add({
			    targets: this.#sprite,
				displayWidth: 0,
				visible: false,
				duration: 400,
				ease: 'Sine.easeInOut',
				yoyo: false,
				
		    });
        }

    }
    // Actualiza el texto.
    shapeScale(x, y)
    {
        this.setDisplaySize(this.displayWidth*x, this.displayHeight*y);
    }
    
    getSprite()
    {
        return this.#sprite;
    }
}