import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Gaia extends Beast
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
            for(let i = 0; i < 5; i++){
                this._pentagon.healPosition(10, i+1);
            }
    }

    onDeath(event) {
        this.#habilityActive = false;
        super.onDeath(event);
    }


}
