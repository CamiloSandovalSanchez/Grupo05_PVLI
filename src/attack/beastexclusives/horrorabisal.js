import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class HorrorAbisal extends Beast
{
    #habilityActive = false;
    #defenseAdded = false;
    #defenseSubtracted = true;

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        this.#habilityActive = true;
    }

    rotationEvent(){
        if (this._position >= 1 && this._position <= 3 && !this.#defenseAdded){
                for (let i = 0; i < 3; i++){
                    if (i+1 !== this._position) this._pentagon.addBeastDefense(-5, i+1); // Todas las bestias reciben el nerf de defensa menos la que lo provoca
                    this._rivalPentagon.addBeastDefense(-5, i+1);
                }
                this.#habilityActive = false;
            }
    }

    onDeath(event) {
        this.#habilityActive = false;
        super.onDeath(event);
    }


}