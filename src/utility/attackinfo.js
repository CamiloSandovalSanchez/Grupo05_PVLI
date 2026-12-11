import Element from './element.js'

// Contiene información sobre un ataque; será un contenedor de toda la información vital para llevar el sistema de ataques.
// No se relaciona en nada con los cooldown de ataque de las bestias, su forma de atacar ni sus build-ups
export default class AttackInfo
{
    // Lo más parecido a un enum que hay en javascript: Object.freeze evita que cambien.
    // Define los tipos de ataque, accesibles con AttackInfo.attackTypes.
    static attackTypes = Object.freeze({
        NORMAL: 0,
        PIERCING: 1, // ignora la defensa
        DIRECT: 2, // ignora bestías; ataca directamente al líder
        DEATH_TOUCH: 3, // elimina de inmediato a las criaturas
        UNABLE: 4 // No puede atacar da igual la situación
    });

    static ELEMENT_STRENGHT_MULTIPLIER = 1.5;
    static ELEMENT_WEAKNESS_MULTIPLIER = 0.75;

    // Variables de la clase:
    /* -- Identificación de mecánicas adicionales -- */
    #canHurtLeader; // booleano que indica si el ataque es capaz de hacer daño a líderes de equipo.
    #addBuildupSlow; // float que indica cuanto build-up de ataque se añade a la bestia atacada. Si es negativo no hace nada.
    #type; // AttackInfo.attackTypes que indica el tipo del ataque.
    #element; // referencia al objeto de tipo element que indica el tipo elemental del ataque.

    /* -- Atributos del ataque -- */
    #damage; // Suma del ataque y sus modificadores; getDamage limita el daño efectivo a 0.
    #attackOrigin; // entero que indica la posición de la bestía atacante en su pentágono. Será >= 1 y <=5.
    #attackTarget; // entero que indica a atacar. Será >= 1 y <=5.
    #attackEnemy; // booleano que determina si se debe atacar al pentágono oponente o al tuyo propio
    #statBlock; // Booleano que determina si la bestia puede recibir cambios de estadísticas o no

    #ogAttack; // float que servirá para guardar el ataque original de la bestia, teniendo una manera de revertirlo en caso de que la stat cambie

    // Constructora de la clase.
    constructor(damage, type, element, canHurtLeader = true, addBuildupSlow = -1, attackEnemy = true, statBlock = false)
    {
        // Asignación de parámetros de entrada, asegurandose de que los tipos sean correctos.
        if(Object.values(AttackInfo.attackTypes).includes(type)) this.#type = type;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"type\" sin ser un AttackInfo.attackTypes.");

        if (type === AttackInfo.attackTypes.DEATH_TOUCH) this.#damage = Infinity; // se forzará el daño infinito si el ataque es DeathTouch.
        else if (typeof damage === "number" && damage >= 0) {this.#damage = damage; this.#ogAttack = damage;}
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"damage\" incorrecto.");

        try 
        {
            this.#element = Element.CheckForElement(element);
        }
        catch
        {
            throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"element\" sin ser un elemento.");
        }

        if (typeof canHurtLeader === "boolean") this.#canHurtLeader = canHurtLeader;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"canHurtLeader\" no booleano.");

        if (typeof addBuildupSlow === "number") this.#addBuildupSlow = addBuildupSlow;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"addBuildupSlow\" que no es número.");
        
        if (typeof attackEnemy === "boolean") this.#attackEnemy = attackEnemy;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"attackEnemy\" no booleano.");

        if (typeof statBlock === "boolean") this.#statBlock = statBlock;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"statBlock\" no booleano.");

        // Suscripción al evento de cambio de daño.
        // Podrá ser útil en el futuro para la implementación de las herramientas así que lo dejo aquí
        // this.addEventListener("addAttack",(event) => this.addAttack(event));
    }

    /* -- Getters -- */
    // Devuelve del daño del ataque
    getDamage()
    {
        return Math.max(0, this.#damage);
    }

    // Devuelve el tipo del ataque.
    getAttackType()
    {
        return this.#type;
    }

    // Devuelve el elemento del ataque.
    getElement()
    {
        return this.#element;
    }

    // Devuelve la posición a atacar.
    getAttackTarget()
    {
        return this.#attackTarget;
    }

    // Devuelve la posición de origen del ataque.
    getAttackOrigin()
    {
        return this.#attackOrigin;
    }

    // Devuelve si el ataque puede dañar a lideres de equipo.
    getCanHurtLeader()
    {
        return this.#canHurtLeader;
    }

    // Devuelve si el ataque puede añadir tiempo al buildup de la bestia dañada.
    // Un número negativo indica que no añade buildup.
    getAddBuildupSlow()
    {
        return this.#addBuildupSlow;
    }

    //Devuelve si el objetivo del ataque es el pentágono enemigo o el aliado
    getAttackEnemy(){
        return this.#attackEnemy;
    }

    // Devuelve la capacidad de la bestia para poder tener sus estadísticas alteradas
    getStatBlock(){
        return this.#statBlock;
    }

    /* -- Setters -- */

    // Método para cambiar la estadística de ataque de esta bestia
    addAttack(value){
        if (this.#statBlock === false){
            if (typeof value === "number" && Number.isFinite(value)) this.#damage += value;
            else throw new TypeError("El argumento introducido en el cambio de ataque no es compatible");
        }
    }

    setAttack(value){
        if (this.#statBlock === false){
            if (typeof value === "number" && Number.isFinite(value)) this.#damage = value;
            else throw new TypeError("El argumento introducido en el cambio de ataque no es compatible");
        }
    }

    // Método para establecer el #attackTarget.
    setAttackTarget(attackTarget)
    {
        if (Number.isInteger(attackTarget) && attackTarget >= 1 && attackTarget <= 5) this.#attackTarget = attackTarget;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"attackTarget\" incorrecto.");
    }

    // Metodo para establecer el #attackOrigin.
    setAttackOrigin(attackOrigin)
    {
        if (Number.isInteger(attackOrigin) && attackOrigin >= 1 && attackOrigin <= 5) this.#attackOrigin = attackOrigin;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"attackOrigin\" incorrecto.");
    }

    // Método para establecer el pentágono a atacar
    setTargetEnemyPentagon(target){
        if(typeof target === "boolean") this.#attackEnemy = target;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"target\" incorrecto.");
    }

    // Método para establecer si la bestia cambia a poder atacar al líder o no
    setcanHurtLeader(bool){
        if(typeof bool === "boolean") this.#canHurtLeader = bool;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"bool (de canhurtLeader)\" incorrecto.");
    }

    // Método para establecer si la bestia cambia a poder atacar al líder o no
    setcanStatBlock(bool){
        if(typeof bool === "boolean") this.#statBlock = bool;
        else throw new TypeError("Se ha intentado construir un AttackInfo con el parámetro de entrada \"bool (de statBlock)\" incorrecto.");
    }

    revertAttackStat(){
        this.#damage = this.#ogAttack;
    }

}
