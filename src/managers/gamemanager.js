import SceneManager from "./scenemanager.js";
import Pentagon from "../combat/pentagon.js";
import InventoryData from "../selection/logicinventory/inventorydata.js";

export default class GameManager extends EventTarget{

   // Variables de la clase:
    static instance;
    #scene;
    #battleOn;

    constructor(Scene)
    {
        super();

        if (GameManager.instance) {
        GameManager.instance.#scene = Scene;
        GameManager.instance.#battleOn = true;
        return GameManager.instance;
        }
        
        this.#battleOn = true;
        if (Scene instanceof Phaser.Scene) this.#scene = Scene;
        else console.error("Constructora de BeastManager llamada con parámetro scene inválido. Funcionará mal");
        
        GameManager.instance = this;
        this.invent = new InventoryData(Scene)
    }

    endBattle(player){
        if (!this.#battleOn) return;
        this.#battleOn = false;
        if (!player) this.#victory();
        else this.#defeat();
    }

    freezeBattle(){
        this.#battleOn = false;
    }

    startBattle(){
        this.#battleOn = true;
        this.dispatchEvent(new Event("BattleStarted"));
        
    }

    update(dt){
        
    }

    #victory(){
        const scene = this.#scene;
        const { width, height } = scene.scale;
        const esJefe = scene.datosCombate?.encuentro?.tipo === "Jefe";

        scene.add.rectangle( width / 2, height / 2, width, height, 0x000000, 0.7).setDepth(1000).setInteractive();

        scene.add.rectangle(width / 2, height / 2,480, 240,0x320045).setDepth(1001);

        scene.add.text(width / 2, height / 2 - 50, esJefe ? "¡VICTORIA FINAL!" : "¡VICTORIA!",{fontSize: "42px",color: "#ffffff"}).setOrigin(0.5).setDepth(1002);

        const boton = scene.add.text(width / 2, height / 2 + 60, esJefe ? "Volver al menú" : "Continuar",{fontSize: "24px",color: "#ffffff",backgroundColor: "#880099",padding: { x: 20, y: 12 }}).setOrigin(0.5).setDepth(1002).setInteractive();

    boton.once("pointerdown", () => {
        boton.disableInteractive();

        const datos = scene.datosCombate;

        if (esJefe || !datos || !datos.encuentro) {
            scene.scene.start("mainmenu");
            return;
        }

        if (datos.encuentro.tipo === "Combate") {
            scene.scene.start("mapScene", {combateCompletado: {casillaId: datos.casillaId}});
        } 
        else 
        {
            scene.scene.start("mapScene");
        }
        });
    }

#defeat(){
    const scene = this.#scene;
    const { width, height } = scene.scale;
    this.invent.resetInventory();

    scene.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7).setDepth(1000).setInteractive();

    scene.add.rectangle(width / 2, height / 2, 480, 240, 0x320045).setDepth(1001);

    scene.add.text(width / 2, height / 2 - 50, "DERROTA", {fontSize: "42px", color: "#ffffff"}).setOrigin(0.5).setDepth(1002);

    const boton = scene.add.text(width / 2, height / 2 + 60, "Volver al menú", {fontSize: "24px", color: "#ffffff", backgroundColor: "#880099", padding: {x: 20, y: 12}}).setOrigin(0.5).setDepth(1002).setInteractive();

    boton.once("pointerdown", () => {
        boton.disableInteractive();
        scene.scene.start("mainmenu");
    });
}
    
    getBattleOn(){
        return this.#battleOn;
    }
}
