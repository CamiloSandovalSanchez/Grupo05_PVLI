import Beast from "./beast.js"
import TeamLeader from "./teamleader.js"
import AttackInfo from "../utility/attackinfo.js"

import SpriteContainer from "../render/spritecontainer.js"
import RotateButton from "../render/filldisplay/rotatebutton.js"
import GameManager from "../managers/gamemanager.js"
import Element from "../utility/element.js"

// Clase encargada de representar un pentágono del juego.
// Se encarga de recibir y repartir todas las interacciones del juego.
// A su vez se encarga de llevar toda la lógica de las rotaciones del juego.
export default class Pentagon extends EventTarget
{
    static DEFAULT_ROTATIONCOOLDOWN = 5;

    // Variables de la clase:
    #beasts = new Array(5); // las 5 bestias del pentágono, siguiendo la siguiente formación:
    //        1
    //   5   
    //           2
    //   4
    //        3
    // (1, 2, 3 en el frente, de arriba a abajo, y 4, 5 en las traseras, de abajo a arriba)
    // En todo momento se usaran los indices indicados por este esquema; no se usará la convención de 0 a 4.
    #tPassedSinceRotation = 0; // variable float para almacenar cuanto tiempo ha pasado desde la última rotación. en ms
    #isRotating = false; // Evita giros recursivos entre habilidades de Oráculos.
    #rotationCooldown; // variable float que indica el cooldown entre rotaciones. en s
    #leader = null; // referencia al objeto lider del pentágono
    #rivalPentagon = null; // referencia al pentágono rival. No incluido en la constructora; usar el método SetRivalPentagon().
    #rotationBlocked = false; // Variable que permiteo no rotar a los pentágonos

    #sprite; // sprite del pentágono
    #clockwiseRotationButton;
    #counterClockwiseRotationButton;

    // Método para establecer el pentágono rival fuera de la constructora, evitando bucles infinitos de inicialización.
    setRivalPentagon(rivalPentagon)
    {
        if (rivalPentagon instanceof Pentagon) 
        {
            this.#rivalPentagon = rivalPentagon;
            for(let i = 0; i < this.#beasts.length; ++i) 
            {
                if (this.#beasts[i] !== null) this.#beasts[i].setRivalPentagon(rivalPentagon);
            }
            if (this.#leader !== null) this.#leader.setRivalPentagon(rivalPentagon);
        }
        else throw new TypeError("SetRivalPentagon llamado en un Pentagon con un parámetro que no era instancia de Pentagon");
    }

    // Método para establecer a un lider en el pentágono.
    setLeader(leader)
    {
        //console.log(leader);
        if (leader instanceof TeamLeader)
        {
            this.#leader = leader;
            this.#leader.setPentagon(this);
            if (this.#rivalPentagon !== null) this.#leader.setRivalPentagon(this.#rivalPentagon);
        }
        else console.error("Se ha intentado establecer en Pentagon el parámetro leader sin ser instancia de TeamLeader")
    }

    // Método para establecer a una bestia en el pentágono.
    setBeast(beast, index)
    {
        //console.log(beast, index)
        if (beast instanceof Beast)
        {
            this.#beasts[index] = beast;
            this.#beasts[index].setPentagon(this);
            this.#beasts[index].setPosition(index + 1, this.isPlayerPentagon());
            if (this.#rivalPentagon !== null) this.#beasts[index].setRivalPentagon(this.#rivalPentagon);
        }
        else if (beast === null)
        {
            this.#beasts[index] = beast;
        }
        else console.error("Se ha intentado establecer en Pentagon un parámetro de bestia que no era válida");
    }

    // Constructora de la clase.
    constructor(beast1, beast2, beast3, beast4, beast5, leader, sprite, clockwiseRotationButton, counterClockwiseRotationButton, rotationCooldown = Pentagon.DEFAULT_ROTATIONCOOLDOWN)
    {
        super();

        // Asegurarse del tipo de las variables y asignación.
        if (sprite instanceof SpriteContainer) 
        {
            this.#sprite = sprite; // obligatoriamente antes que las beast
        }
        else throw new TypeError("Constructora de Pentagon llamada con parámetro sprite sin ser instancia de Sprite");

        this.setLeader(leader)// obligatoriamente antes que las beast y sprite

        //  Introducimos a las bestias al pentágono adecuadamente.
        this.setBeast(beast1, 0);
        this.setBeast(beast2, 1);
        this.setBeast(beast3, 2);
        this.setBeast(beast4, 3);
        this.setBeast(beast5, 4);
        
        if (typeof rotationCooldown === "number" && rotationCooldown > 0) this.#rotationCooldown = rotationCooldown;
        else throw new TypeError("Constructora de Pentagon llamada con parámetro rotationCooldwon no número");

        if (clockwiseRotationButton instanceof RotateButton) this.#clockwiseRotationButton = clockwiseRotationButton;
        else throw new TypeError("Constructora de Pentagon llamada con parámetro clockwiseRotationButton sin ser instancia de RotateButton");
        this.#clockwiseRotationButton.onRotation(this.tryToRotate.bind(this));
        this.#sprite.add(this.#clockwiseRotationButton);

        if (counterClockwiseRotationButton instanceof RotateButton) this.#counterClockwiseRotationButton = counterClockwiseRotationButton;
        else throw new TypeError("Constructora de Pentagon llamada con parámetro counterClockwiseRotationButton sin ser instancia de RotateButton");
        this.#counterClockwiseRotationButton.onRotation(this.tryToRotate.bind(this));
        this.#sprite.add(this.#counterClockwiseRotationButton);

        this.#sprite.setDepth(0);
        this.#sprite.setDepth(0);

        if (!this.isPlayerPentagon()) {
            this.#sprite.flipX(true);
            this.#clockwiseRotationButton.setVisible(false);
            this.#counterClockwiseRotationButton.setVisible(false);
        }

        this.onlyShowcase = false;

    }

    // Método para acceder al valor de x del sprite del pentágono.
    getSpriteX()
    {
        return this.#sprite.x;
    }

    // Método para acceder al valor de y del sprite del pentágono.
    getSpriteY()
    {
        return this.#sprite.y;
    }

    getBeasts()
    {
        return this.#beasts.slice();
    }

    // Método para intentar rotar el pentágono. Puede fallar, devolviendo un booleano que indica su éxito.
    tryToRotate(direction)
    {
        if (this.#tPassedSinceRotation >= this.#rotationCooldown * 1000 && GameManager.instance.getBattleOn())   
        {
            this.forceRotate(direction);

            return true;
        }
        else return false;
    }

    // Método para rotar el pentágono a la fuerza. No falla.
    forceRotate(direction)
    {
        if (this.#isRotating || this.#rotationBlocked) return;
        this.#isRotating = true;
        try {
        if (direction) this.#beasts.unshift(this.#beasts.pop());  // si beasts = [A, B, C, D, E], lo cambia a [E, A, B, C, D]
        else this.#beasts.push(this.#beasts.shift());  // si beasts = [A, B, C, D, E], lo cambia a [B, C, D, E, A]

        for(let i = 0; i < this.#beasts.length; ++i) if (this.#beasts[i] !== null) this.#beasts[i].setPosition(i + 1, this.isPlayerPentagon());

        this.#tPassedSinceRotation = 0;
        
        // Se lanza evento de rotación de pentágono.
        this.dispatchEvent(new Event("RotationEvent"));
        } finally {
            this.#isRotating = false;
        }
    }

    addBeastAttack(value, pos) {
        if (pos < 1 || pos > 5) return;
        const beast = this.#beasts[pos - 1];
        if (beast !== null && !beast.isDead()) {
            beast.addAttack(value);
        }
    }

    addBeastDefense(value, pos) {
        if (pos < 1 || pos > 5) return;
        const beast = this.#beasts[pos - 1];
        if (beast !== null && !beast.isDead()) {
            beast.addDefense(value);
        }
    }

    // Actualiza el pentágono.
    update(dt)
    {
        if (!GameManager.instance.getBattleOn()) return;

        this.#tPassedSinceRotation += dt;

        for (let i = 0; i < this.#beasts.length; i++) {
            if (this.#beasts[i] !== null) {
                this.#beasts[i].update(dt);
            }
        }

        if (!GameManager.instance.getBattleOn()) return;

        if (!this.isPlayerPentagon()) {
            if (this.#tPassedSinceRotation >= this.#rotationCooldown * 1000) {
                this.chooseRotation();
            }
        }

        this.#clockwiseRotationButton.updateButton(this.#tPassedSinceRotation / 1000, this.#rotationCooldown);
        this.#counterClockwiseRotationButton.updateButton(this.#tPassedSinceRotation / 1000, this.#rotationCooldown);

        if (!this.isPlayerPentagon()) {
            this.#clockwiseRotationButton.disableButton();
            this.#counterClockwiseRotationButton.disableButton();
        }
    }

    // Método para mandar un ataque a las bestias de este pentágono.
    attackPosition(attack)
    {
        if (!GameManager.instance.getBattleOn()) return;

        if (attack instanceof AttackInfo) 
        {
            if (attack.getAttackType() !== AttackInfo.attackTypes.UNABLE){ // Solo si la bestia no está marcada como no poder atacar
                if (this.#beasts[attack.getAttackTarget() - 1] === null || // si no hay bestia
                this.#beasts[attack.getAttackTarget() - 1].isDead() || // o si el objetivo ha muerto
                attack.getAttackType() === AttackInfo.attackTypes.DIRECT) // o si el tipo de ataque es directo
                {
                    if (attack.getCanHurtLeader())
                        this.#leader.recieveHit(attack); // atacar al lider
                }
                
                else this.#beasts[attack.getAttackTarget() - 1].recieveHit(attack); // atacar a la bestia
            }
        }
        else console.error("Se esta intentando atacar en un Pentagon con un objeto que no es un AttackInfo. Se ignorará el ataque");
    }

    chooseRotation()
    {
        const getScore = offset => {
            let score = 0;

            for (let position = 0; position < 3; position++) {
                const index = (position - offset + 5) % 5;
                const beast = this.#beasts[index];

                if (beast === null || beast.isDead()) continue;

                score += 5 + beast.getStats().attackPower;
            }

            return score;
        };

        const currentScore = getScore(0);
        const clockwiseScore = getScore(1);
        const counterClockwiseScore = getScore(-1);

        if (clockwiseScore > currentScore && clockwiseScore >= counterClockwiseScore) {
            this.tryToRotate(true);
        }
        else if (counterClockwiseScore > currentScore) {
            this.tryToRotate(false);
        }
    }

    // Método para curar a las bestias de este pentágono.
    healPosition(healPoints, position)
    {
        if (position >= 1 && position <= 5) 
        {
            if (this.#beasts[position - 1] !== null && // si hay bestia
                !this.#beasts[position - 1].isDead()) // y no ha muerto
                 this.#beasts[position - 1].recieveHeal(healPoints); // curar
        }
        else console.error("Se esta intentado curar en un Pentagono con una posición inválida. Se ignorará");
    }

    // Método para eliminar una bestia que ha muerto
    beastDied(position)
    {
        if (position >= 1 && position <= 5)
        {
            this.#beasts[position - 1] = null; // dejar que el recolector de basura lo borre.
        }
        else console.error("Se ha mandado una posición errónea al beastDied() de un Pentagon.")
        this.emptyPentagon();
    }

    teamLeaderDied(){
        if (this.#leader === null) return;

        GameManager.instance.endBattle(this.isPlayerPentagon()); // Si el líder muere acaba la batalla
        this.#leader = null; // Desactivamos el lider
    }

    // Devuelve si este se trata del pentágono del jugador.
    isPlayerPentagon()
    {
        return this.#leader.getIsPlayer();
    }

    // Método que cambia el cooldown de rotación del pentágono
    changeRotationCooldown(value){
        // if(this.getIsPlayer() === isPlayer)
        this.#rotationCooldown += value;
    }


    emptyPentagon(){
        if (!GameManager.instance.getBattleOn()) return;

        let empty = true;
        let i = 0;

        while(empty && i < this.#beasts.length)
        {
            if (!(this.#beasts[i] === null)) empty = false;
            i++;
        }
        if (empty) {
            GameManager.instance.endBattle(this.isPlayerPentagon());
        };
    }

    destroy()
    {   
        for (let i = 0; i < 5; ++i)
        {
            if (this.#beasts[i] != null)
                {
                    this.#beasts[i].destroy();
                }
        }
        this.#leader.destroy();
        this.#clockwiseRotationButton.destroy();
        this.#counterClockwiseRotationButton.destroy();
        this.#sprite.destroy();
    }
    // MÉTODOS DE FUNCIONAMIENTO DE BESTIAS

    getHighestHPBeast(){
        let pos = null;
        let highestHP = -Infinity;
        for (let i = 0; i < 5; i++){
            const beast = this.#beasts[i];
            if (beast !== null && !beast.isDead() && beast.getBeastHP() > highestHP) {
                pos = i + 1;
                highestHP = beast.getBeastHP();
            }
        }
        return pos;
    }

    reduceNonWaterAttackStat(value){
        for (let i = 0; i < 5; i++){
            if (this.#beasts[i] !== null && !this.#beasts[i].isDead() && (this.#beasts[i].getBeastattackElem().getType() !== Element.types.WATER)) this.#beasts[i].addAttack(value);
        }
    }

    changeRotationLock(bool){
        if (typeof bool === "boolean") this.#rotationBlocked = bool;
    }

    invertStats(pos){
        let aux1 = this.#beasts[i-1].getStats().attack;
        let aux2 = this.#beasts[i-1].getStats().defense;

        this.#beasts[i-1].setBAttack(aux2);
        this.#beasts[i-1].setBDefense(aux1);
    }
}
