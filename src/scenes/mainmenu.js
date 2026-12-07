import menuButton from '../render/menubutton.js';
import BeastCard from '../selection/logicinventory/cards/beastcard.js';
import InventoryData from '../selection/logicinventory/inventorydata.js';


 export default class mainmenu extends Phaser.Scene{

    constructor()
    {
        super({key: 'mainmenu'});

    }

    preload()
    {
        
	}

    create()
    {
        this.createAnims();

        const datosPartida = [
            'aura',
            'progresoMapa',
            'encuentrosMapa1',
            'recompensasCombateMapa1',
            'bestiasRecompensadas'
        ];

        for (const clave of datosPartida) {
            this.registry.remove(clave);
        }

        this.bgImage = this.add.image(0,0,'fondo').setOrigin(0,0);
        this.bgImage.setScale(0.288);
        this.bgtransp = this.add.rectangle( 0, 0, 800, 600, 0x320045, 0.35).setOrigin(0,0);

        this.logoImage= this.add.sprite(400,125,'logo');
        this.logoImage.setScale(0.5);

        //const startButton = this.add.image(200,250,'start').setOrigin(0,0);
        //logoImage.setScale(0.75);


        this.startButton = new menuButton("START", this, 0.5, 0.6, 0.4, 0xff00ff, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.startButton.setFuncionality('combatScene');

        this.mapButton = new menuButton("MAP", this, 0.5, 0.75, 0.4, 0xcd00cd, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.mapButton.setFuncionality('mapScene');

        this.creditButton = new menuButton("CREDITOS", this, 0.5, 0.9, 0.4, 0xaa00bb, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.creditButton.setFuncionality('creditScene');
        
        //this.card = new BeastCard(this, 0.5, 0.5, 1, "cApolo", null, "Apolo", 3);
        //this.card = new BeastCard(this, 0.7, 0.5, 1, "cAtlas", null, "Atlas", 3);

        this.invent = new InventoryData(this);
        this.invent.addBeast("Apolo", "bleh");
        this.invent.addBeast("Atlas", "bleh2");
        this.invent.addBeast("AquaBlob", "bleh3");
        this.invent.addBeast("LavaSlime", "bleh");
        //this.invent.addBeast("SmokePuff", "bleh2");
        //this.invent.addBeast("LightningSpirit", "bleh3");
        //this.invent.addBeast("Golem", "bleh3");
        this.inventoryAct = this.invent.showcaseBeasts(0.5,0.3);

        this.inventoryAct.y += 50;
        this.inventoryAct.x -= 150;

        this.menuTweens();
    }

    update(t, dt)
    {
        this.startButton.update(dt);
        this.mapButton.update(dt);
        this.creditButton.update(dt);
        //this.inventoryAct.y--;
    }
    
    createAnims(){ //Esto mejor en una escena de boot, donde vaya a ejecutarse una única vez.
 
        this.anims.create({
            key: "janitor_idle",
            frames: this.anims.generateFrameNumbers("janitorSheet", { start: 0, end: 5 }),
            frameRate: 6,
            repeat: -1
        }); 
    }

    menuTweens(){
		this.tweens.add({
	    	targets: this.logoImage,
	    	tint: 0xffffff,
	    	y: '+=5',
	    	scale: '*=1.05',
	    	rotation: '+=0.05',//radianes
	    	duration: 3000,
	    	ease: 'Sine.easeInOut',
	    	yoyo: true, 
            repeat: -1
	    });
		this.tweens.add({
	    	targets: this.bgtransp,
            alpha: 0.27,
	    	duration: 4000,
	    	ease: 'Sine.easeInOut',
	    	yoyo: true, 
            repeat: -1
	    });
		this.tweens.add({
	    	targets: this.startButton,
	    	tint: 0xffffff,
	    	y: '+=5',
	    	duration: 2000,
	    	ease: 'linear',
	    	yoyo: true, 
            repeat: -1
	    });
		this.tweens.add({
	    	targets: this.mapButton,
	    	tint: 0xffffff,
	    	y: '+=5',
	    	duration: 2000,
	    	ease: 'linear',
	    	yoyo: true, 
            repeat: -1
	    });
		this.tweens.add({
	    	targets: this.creditButton,
	    	tint: 0xffffff,
	    	y: '+=5',
	    	duration: 2000,
	    	ease: 'linear',
	    	yoyo: true, 
            repeat: -1
	    });

    }

}