import Element from '../utility/element.js'
import AttackInfo from '../utility/attackinfo.js'
import DeathInfo from '../utility/deathinfo.js'

// Clase padre de una variedad de objetos usados para representar vida.
// Servirá para implementar diferentes mecánicas relacionadas con la parte de la "vida" y que la clase mediadora Beast sepa utilizarlas.
// Extiende "EventTarget", una clase por defecto en JavaScript que permite incluir eventos.
export default class HasHealth extends EventTarget
{
    // Variables de la clase:
    #maxLifePoints; // vida máxima del objeto; no se curará más allá de este límite.
    #currentLifePoints; // vida actual del objeto
    #defense; // defensa del objeto
    #element; // tipo elemental del objeto

    #ogDefense;

    // Constructora de la clase
    constructor(healthPoints, defense, element)
    {
        super(); // llamar a la construcotra de EventTarget
        
        // Veríficación de los tipos de parámetros y su asignación.
        if (typeof healthPoints === "number" && healthPoints > 0)
        {
            this.#maxLifePoints = healthPoints;
            this.#currentLifePoints = healthPoints;
        }
        else throw new TypeError("Se ha intentado crear un objeto HasHealth con el parámetro \"healthPoints\" sin ser un número válido");

        if (typeof defense === 'number' && defense >= 0) {this.#defense = defense; this.#ogDefense = defense;}
        else throw new TypeError("Se ha intentado crear un objeto HasHealth con el parámetro \"defense\" sin ser un número válido");

        try
        {
            this.#element = Element.CheckForElement(element);
        }
        catch
        {
            throw new TypeError("Se ha intentado crear un objeto HasHealth con el parámetro \"element\" sin ser un elemento");
        }
    }

    getCurrentHealth()
    {
        return this.#currentLifePoints;
    }

    getMaxHealth()
    {
        return this.#maxLifePoints;
    }

    getDefense()
    {
        return this.#defense;
    }

    setDefense(value)
    {
        if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
            throw new TypeError("La defensa debe ser un número válido mayor o igual a 0");
        }

        this.#defense = value;
    }

    setInitialHealth(value)
    {
        if (typeof value !== "number" || !Number.isFinite(value) || value < 1) {
            throw new TypeError("La vida inicial debe ser un número válido mayor o igual a 1");
        }

        this.#maxLifePoints = value;
        this.#currentLifePoints = value;
    }

    // Método encargado de realizar el daño al objeto con vida según el tipo de ataque.
    // Asume que attack es un AttackInfo (delega la tarea al objeto que actua como intermediario; Beast o TeamLeader son ejemplos)
    hit(attack)
    {
        if (this.isDead()) return;
        
        // Cálculo de la modificación elemental del daño
        let dealtDamage = attack.getDamage();
        if ((attack.getElement().isStrongAgainst(this.#element))) dealtDamage = Math.round(dealtDamage * AttackInfo.ELEMENT_STRENGHT_MULTIPLIER);
        else if ((attack.getElement().isWeakAgainst(this.#element))) dealtDamage = Math.round(dealtDamage * AttackInfo.ELEMENT_WEAKNESS_MULTIPLIER);

        // Aplicación del daño
        switch(attack.getAttackType())
        {
            case (AttackInfo.attackTypes.NORMAL):
                this.#currentLifePoints -= Math.max(0, dealtDamage - this.#defense);
                break;
            case (AttackInfo.attackTypes.PIERCING):
                this.#currentLifePoints -= dealtDamage;
                break;
            case (AttackInfo.attackTypes.DEATH_TOUCH):
                this.#currentLifePoints = 0;
                break;
        }
        if (this.#currentLifePoints <= 0) this.death();
    }

    // Método para curar el objeto con vida.
    // healPoints ha de ser un número.
    heal(healPoints)
    {
        if (typeof healPoints === "number" )
        {
            if (healPoints > 0)
            {
                this.#currentLifePoints += healPoints;
                if (this.#currentLifePoints > this.#maxLifePoints) this.#currentLifePoints = this.#maxLifePoints;
            }
            else console.error("Se ha mandado al método heal() de un HasHealth una curación negativa. Se ignorará la curación");
        }
        else console.error("Se ha mandado al método heal() de un HasHealth un parámetro que no es un número. Se ignorará la curación.")
    }

    // Método de cambio de la stat de defensa de la bestia
    changeDefense(value){
        if (typeof value === "number" && Number.isFinite(value)) this.#defense = Math.max(0, this.#defense + value);
        else throw new TypeError("El argumento introducido en el cambio de defensa no es compatible");
    }

    // Método de muerte del objeto con vida.
    death()
    {
        // Inicialización del objeto deathInfo
        let deathInfo = new DeathInfo();
        deathInfo.setElement(this.#element);

        // Lanza el evento "death" con el deathInfo incompleto.
        this.dispatchEvent(new CustomEvent("death", {detail: deathInfo}))
    }

    revertDefense(){
        this.#defense = this.#ogDefense;
    }

    // Método que devuelve un booleano indicando si el objeto ha muerto
    isDead()
    {
        return (this.#currentLifePoints <= 0);
    }
}
