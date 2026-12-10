import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class EsponjaDeMar extends Beast
{
    #habilityActive = false;
    #changeApplied = false;

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        this.#habilityActive = true;
    }

    rotationEvent(){
        this.#changeApplied = false;
    }

    update(dt){
        super(dt);
        if(this._position === 1 && !this.#changeApplied){
            this.#changeApplied = true;
            this._attackObject.revertAttackStat();
            this._lifeObject.revertDefense();
            this._attackObject.addAttack(15);
            this._lifeObject.changeDefense(5);
        }
        else if (this._position === 2 && !this.#changeApplied){
            this.#changeApplied = true;
            this._attackObject.revertAttackStat();
            this._lifeObject.revertDefense();
            this._attackObject.addAttack(10);
            this._lifeObject.changeDefense(10);
        }
        else if (this._position === 3 && !this.#changeApplied){
            this.#changeApplied = true;
            this._attackObject.revertAttackStat();
            this._lifeObject.revertDefense();
            this._attackObject.addAttack(5);
            this._lifeObject.changeDefense(15);
        }
    }

    onDeath(event) {
        this.#habilityActive = false;
        super.onDeath(event);
    }


}