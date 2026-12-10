import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class ApoloDiosDelSol extends Beast
{
    #buffTargets = [];
    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    beginBattle(){
        if (this.#buffTargets.length > 0) return;
        const beasts = this._pentagon.getBeasts();
        for (const index of [(this._position + 3) % 5, this._position % 5]) {
            const beast = beasts[index];
            if (beast === null || beast.isDead()) continue;
            beast.addAttack(10);
            this.#buffTargets.push(beast);
        }
    }
    
    onDeath(event) {
        for (const beast of this.#buffTargets) beast.addAttack(-10);
        this.#buffTargets = [];
        super.onDeath(event);
    }


}
