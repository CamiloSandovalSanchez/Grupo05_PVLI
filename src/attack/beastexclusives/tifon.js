import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Tifon extends Beast
{
    #inversionApplied = false;

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        if (this._position >= 1 && this._position <= 3 && !this.#inversionApplied){
            for (let i = 0; i < 5; i++){
                this._pentagon.invertStats(i+1)
                this.#inversionApplied = true;
            }
        }
    }

    rotationEvent(){
        if (this._position >= 1 && this._position <= 3 && !this.#inversionApplied){
            for (let i = 0; i < 5; i++){
                this._pentagon.invertStats(i+1)
                this.#inversionApplied = true;
            }
        }
        else if (this._position >= 4 && this._position <= 5 && this.#inversionApplied){
            for (let i = 0; i < 5; i++){
                this._pentagon.invertStats(i+1)
                this.#inversionApplied = false;
            }
        }
    }

    onDeath(event) {
        if (this.#inversionApplied){
            for (let i = 0; i < 5; i++){
                this._pentagon.invertStats(i+1)
                this.#inversionApplied = false;
            }
        }
        
        super.onDeath(event);
    }


}
