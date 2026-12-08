import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class LeonDeFuego extends Beast
{
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        for (let i = 0; i < 5; i++){
            this._pentagon.addBeastAttack(5, i+1);
        }
    }

    onDeath(event) {
        for (let i = 0; i < 5; i++){
            this._pentagon.addBeastAttack(-5, i+1);
        }
        super.onDeath(event);
    }


}