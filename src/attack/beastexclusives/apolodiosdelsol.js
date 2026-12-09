import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class ApoloDiosDelSol extends Beast
{
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        let pos = this._position;
        let buffpos1 = this._position - 1;
        if (buffpos1 < 1) buffpos1 = 5;
        let buffpos2 = this._position + 1;
        if (buffpos2 > 5) buffpos2 = 1;
        
        this._pentagon.addBeastAttack(10, buffpos1);
        this._pentagon.addBeastAttack(10, buffpos2);
    }
    
    onDeath(event) {
        for (let i = 0; i < 5; i++){
            this._pentagon.addBeastAttack(-5, i+1);
        }
        super.onDeath(event);
    }


}