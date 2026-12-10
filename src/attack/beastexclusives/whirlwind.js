import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Torbellino extends Beast
{
    #habilityActive = false;

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        this.#habilityActive = true;
    }

    onAttack(event){
        super.onAttack(event);
        if (this.#habilityActive)
            this._rivalPentagon.forceRotate(true);
    }

    onDeath(event) {
        this.#habilityActive = false;
        super.onDeath(event);
    }


}
