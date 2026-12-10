import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class LeonDeFuego extends Beast
{
    #buffApplied = false;

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        if (this.#buffApplied) return;
        for (let i = 0; i < 5; i++){
            this._pentagon.addBeastAttack(5, i+1);
        }
        this.#buffApplied = true;
    }

    onDeath(event) {
        if (this.#buffApplied) {
            for (let i = 0; i < 5; i++){
                this._pentagon.addBeastAttack(-5, i+1);
            }
            this.#buffApplied = false;
        }
        super.onDeath(event);
    }


}
