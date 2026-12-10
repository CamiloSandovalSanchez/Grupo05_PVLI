import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Taurox extends Beast
{
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    update(dt){
        if (this.isDead()) return;
        super.update(dt);
        const target = this.getHighestHPEnemyBeastPos();
        if (target != null) this._attackObject.setAttackTarget(target);
    }

}
