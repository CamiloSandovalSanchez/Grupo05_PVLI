//Comentario para realizar un cambio
import mainmenu from "./scenes/mainmenu.js";
import mapScene from "./scenes/mapscene.js";
import combatScene from "./scenes/combatscene.js";
import creditScene from "./scenes/creditscene.js";
import encounterScene from './scenes/encounterscene.js';
import genCombat from "./scenes/gencombat.js";
import bootScene from "./scenes/bootscene.js";
import ProtoSelection from "./scenes/protoselection.js";
/**
 * Inicio del juego en Phaser. Creamos el archivo de configuración del juego y creamos
 * la clase Game de Phaser, encargada de crear e iniciar el juego.
 */
let config = {
    type: Phaser.AUTO,
    parent: "juego",
    scale:
    {
        autoCenter: Phaser.Scale.CENTER_HORIZONTALLY,
        width: 800,
        height: 600,
    },
    
    pixelArt: false,
    backgroundColor: '#FFFFFF',
    physics: { default: "arcade" },
    scene: [bootScene, ProtoSelection, mainmenu, mapScene, combatScene, creditScene, encounterScene, genCombat], // El juego contiene una escena de la clase Village, que extiende de Phaser.Scene
};

new Phaser.Game(config);