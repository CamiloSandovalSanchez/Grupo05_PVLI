import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class BarcoPirataBestia extends Beast {

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        this._pentagon.changeRotationCooldown(-2);
    }

    onDeath(event) {
        this._pentagon.changeRotationCooldown(2);
        super.onDeath(event);
    }
    
}
