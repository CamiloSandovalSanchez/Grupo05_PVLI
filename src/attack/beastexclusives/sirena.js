import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Sirena extends Beast
{
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        this._rivalPentagon.reduceNonWaterAttackStat(-5);
        this._pentagon.reduceNonWaterAttackStat(-5);
    }

    onDeath(event) {
        this._rivalPentagon.reduceNonWaterAttackStat(5);
        this._pentagon.reduceNonWaterAttackStat(5);
        super.onDeath(event);
    }


}