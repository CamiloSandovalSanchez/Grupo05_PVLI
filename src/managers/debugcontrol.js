import SceneManager from "./scenemanager.js";
import Pentagon from "../combat/pentagon.js";
import InventoryData from "../selection/logicinventory/inventorydata.js";

export default class DebugControl{

   // Variables de la clase:
    static instance;
    #debugOn = false;
    #scene = false;

    constructor(Scene)
    {

        if (DebugControl.instance) {
        DebugControl.instance.#scene = Scene;
        DebugControl.instance.#debugOn = true;
        return DebugControl.instance;
        }
        
        if (Scene instanceof Phaser.Scene) this.#scene = Scene;
        else console.error("Constructora de DebugControl llamada con parámetro scene inválido. Funcionará mal");
        
        DebugControl.instance = this;
        this.#debugOn = false;
        //this.invent = new InventoryData(Scene)

        this.t = this.#scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.T);
        this.o = this.#scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.O);
        this.n = this.#scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.N);
        this.i = this.#scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.I);
        
        this.boolsTONI = [false, false, false, false];

        this.t.on("down", () => { this.boolsTONI[0] = true; console.log(this.boolsTONI)});
        this.o.on("down", () => { this.boolsTONI[1] = true; console.log(this.boolsTONI)});
        this.n.on("down", () => { this.boolsTONI[2] = true; console.log(this.boolsTONI)});
        this.i.on("down", () => {
            this.boolsTONI[3] = true;
            console.log(this.boolsTONI)
            if (this.boolsTONI[0] && this.boolsTONI[1] && this.boolsTONI[2] && this.boolsTONI[3]){
                console.log("DEBUG ACTIVADO");
                this.#debugOn = true;
            }
            else {
                this.boolsTONI[0] = false;
                this.boolsTONI[1] = false;
                this.boolsTONI[2] = false;
                this.boolsTONI[3] = false;
            }
        });
        console.log(this)
    }


    debug()
    {
        return (this.boolsTONI[0] && this.boolsTONI[1] && this.boolsTONI[2] && this.boolsTONI[3]);
    }
    update(dt){
        
    }
}
