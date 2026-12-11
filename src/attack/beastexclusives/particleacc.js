import AttackHandler from "../attackhandler.js";
import AttackInfo from "../../utility/attackinfo.js";

// Clase con el ataque por defecto del juego.
export default class AceleradorDeParticulas extends AttackHandler
{
    constructor(attack, attackCooldown)
    {
        super(attack, attackCooldown);
    }

    // Sobreescribe el ataque para crear el de por defecto: se atacan las posiciones (1 <-> 1, 2 <-> 2 y 3 <-> 3)
    _attack()
    {
        let attackPosition = this._attackInfo.getAttackOrigin();
        this._attackInfo.setAttackTarget(attackPosition);
        this.doAttack(this._attackInfo);
        this.changeBuildup(1000);
    }

    // Solo puede atacar desde las posiciones 1, 2 y 3.
    _canAttack()
    {
        if (this._attackInfo.getAttackType() === AttackInfo.attackTypes.UNABLE) return false;
        let attackPosition = this._attackInfo.getAttackOrigin();
        return (attackPosition === 1 || attackPosition === 2 || attackPosition == 3);
    }
}