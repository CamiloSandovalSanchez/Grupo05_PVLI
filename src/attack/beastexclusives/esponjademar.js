import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class EsponjaDeMar extends Beast
{
    #habilityActive = false;

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        this.#habilityActive = true;
    }

    rotationEvent(){
        if(this.#habilityActive)
            this._lifeObject.heal(5);
    }

    onDeath(event) {
        this.#habilityActive = false;
        super.onDeath(event);
    }


}