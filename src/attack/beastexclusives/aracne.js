import Beast from "../../combat/beast.js";

// Clase con el ataque por defecto del juego.
export default class Aracne extends Beast
{

    constructor(lifeObject, attackObject, sprite, healthBar, buildupBar) {
        super(lifeObject, attackObject, sprite, healthBar, buildupBar);
    }

    // Así, si empieza la batalla al frente bloquea los pentágonos al instante
    beginBattle(){
        if (this._position >= 1 && this._position <= 3){
            this._pentagon.changeRotationLock(true);
            this._rivalPentagon.changeRotationLock(true);
        }
    }

    // Si no lo hace, los bloqueará cuando este esté al frente
    rotationEvent(){
        if (this._position >= 1 && this._position <= 3){
            this._pentagon.changeRotationLock(true);
            this._rivalPentagon.changeRotationLock(true);
        }
    }

    onDeath(event) {
        this._pentagon.changeRotationLock(false);
        this._rivalPentagon.changeRotationLock(false);
        super.onDeath(event);
    }


}
