import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Leshen extends Beast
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
            for(let i = 0; i < 3; i++){
                this._pentagon.healPosition(this._attackObject.getDamage(), i+1);
            }
    }

    onDeath(event) {
        this.#habilityActive = false;
        super.onDeath(event);
    }


}
