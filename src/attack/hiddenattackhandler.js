import AttackHandler from "./attackhandler.js";
import AttackInfo from "../utility/attackinfo.js";

export default class HiddenAttack extends AttackHandler
{
    constructor(attack, attackCooldown)
    {
        super(attack, attackCooldown);
    }

    // Sobreescribe el ataque para crear el de por defecto: se atacan las posiciones (1 <-> 1, 2 <-> 2 y 3 <-> 3)
    _attack()
    {
        let attackPosition = this._attackInfo.getAttackOrigin();
        if (attackPosition >= 1 && attackPosition <= 3){
            this._attackInfo.setAttackTarget(attackPosition);
            this.doAttack(this._attackInfo);
        }
        else{
            for (let i = 0; i < 2; i++){
                this._attackInfo.setAttackTarget(i+4);
                this.doAttack(this._attackInfo);
            }
        }

    }

    // Solo puede atacar desde las posiciones 1, 2 y 3.
    _canAttack()
    {
        if (this._attackInfo.getAttackType() === AttackInfo.attackTypes.UNABLE) return false;
        return true;
    }
}