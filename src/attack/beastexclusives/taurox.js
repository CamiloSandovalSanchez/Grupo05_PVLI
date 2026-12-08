import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Taurox extends Beast
{
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    update(dt){
        super (dt);
        this._attackObject.setAttackTarget(this.getHighestHPEnemyBeastPos());
    }

}