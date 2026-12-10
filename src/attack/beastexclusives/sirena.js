import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Sirena extends Beast
{
    #habilityActive = false;
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        if (this.#habilityActive) return;
        this._rivalPentagon.reduceNonWaterAttackStat(-5);
        this._pentagon.reduceNonWaterAttackStat(-5);
        this.#habilityActive = true;
    }

    onDeath(event) {
        if (this.#habilityActive) {
            this._rivalPentagon.reduceNonWaterAttackStat(5);
            this._pentagon.reduceNonWaterAttackStat(5);
            this.#habilityActive = false;
        }
        super.onDeath(event);
    }


}
