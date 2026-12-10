
import AttackHandler from "../attackhandler.js";
import AttackInfo from "../../utility/attackinfo.js";

// Clase con el ataque por defecto del juego.
export default class Leviathan extends AttackHandler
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
    }

    attackOnRotationEvent(){
        // Igualamos el daño de labestia a 5
        this.setDamage(5);

        for (let i = 0; i < 5; i++){
                // Atacamos a todas las bestias de su pentágono    
                this._attackInfo.setAttackTarget(i+1);
                this.doAttack(this._attackInfo);
        }

        // Volvemos al ataque original de cada bestia
        this._attackInfo.revertAttackStat();
    }

    // Solo puede atacar desde las posiciones 1, 2 y 3.
    _canAttack()
    {
        if (this._attackInfo.getAttackType() === AttackInfo.attackTypes.UNABLE) return false;
        let attackPosition = this._attackInfo.getAttackOrigin();
        return (attackPosition === 1 || attackPosition === 2 || attackPosition == 3);
    }
}
