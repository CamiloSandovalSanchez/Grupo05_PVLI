import AttackHandler from "../attackhandler.js";


// Clase con el ataque por defecto del juego.
// Script exclusivo de bloodbath
export default class Bloodbath extends AttackHandler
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

            // En caso de que la haya perdido le devolvemos la propiedad de poder atacar al líder
            this._attackInfo.setcanHurtLeader(true);

            // Atacamos como el ataque por defecto
            this._attackInfo.setTargetEnemyPentagon(true);
            this._attackInfo.setAttackTarget(attackPosition);
            this.doAttack(this._attackInfo);
        }
        else if(attackPosition >= 4 && attackPosition <= 5){

            // Desactivamos que esta bestia pueda atacar al líder
            this._attackInfo.setcanHurtLeader(false);
                
            // Ataca a todo tu pentágono
            this._attackInfo.setTargetEnemyPentagon(false);

            for (let i = 0; i < 5; i++){

                // Atacamos a todas las bestias de tu    
                this._attackInfo.setAttackTarget(i+1);
                this.doAttack(this._attackInfo);

                // Se cura a si mismo por cada ataque hecho a su pentágono
                this.setAttackTarget(attackPosition);
                this.doHeal(this._attackInfo.getDamage());
            }

            // Aumenta su ataque después de hacer daño a tu pentágono
            this._attackInfo.addAttack(5);
        }
    }

    // Solo puede atacar desde las posiciones 1, 2 y 3.
    _canAttack()
    {
        return true;
    }
}