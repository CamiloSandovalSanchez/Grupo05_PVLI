import AttackHandler from "./attackhandler.js";

// Clase con el ataque por defecto del juego.
export default class UncontrolledAttack extends AttackHandler
{
    constructor(attack, attackCooldown)
    {
        super(attack, attackCooldown);
    }

    // Sobreescribe el ataque para crear el de por defecto: se atacan las posiciones (1 <-> 1, 2 <-> 2 y 3 <-> 3)
    _attack()
    {
        let attackPosition = this._attackInfo.getAttackOrigin();
        if(attackPosition >= 1 && attackPosition <= 3){
            this._attackInfo.setTargetPentagon(true);
            this._attackInfo.setAttackTarget(attackPosition);
            this.doAttack(this._attackInfo);
        }
        else{
            for (let i = 0; i < 5; i++){
                this._attackInfo.setAttackTarget(false);
                this._attackInfo.setAttackTarget(i+1);
                this.doAttack(this._attackInfo);
            }
        }
    }

    // Solo puede atacar desde las posiciones 1, 2 y 3.
    _canAttack()
    {
        return true;
    }
}