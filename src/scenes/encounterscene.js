import MenuButton from "../render/menubutton.js";
import genCombat from "./gencombat.js";

// Pantalla provisional que muestra el rival mientras se conecta el combate real.
// En esta prueba, pulsar Volver al mapa cuenta como terminar el combate.
export default class encounterScene extends Phaser.Scene {
    // Prepara la escena y le da su nombre para abrirla desde el mapa.
    constructor() {
        // La clave debe coincidir con la que envia mapscene.js.
        super({ key: 'encuentroProvisional' });
    }

    // Phaser ejecuta create al abrir esta escena. datos viene del mapa.
    create(datos) {
        // Contiene el tipo, nombre y tier del enemigo de esta casilla.
        const encuentro = datos.encuentro;

        // Solo admite combates y jefe. Las herramientas y mejoras usan los menus del mapa.
        // && une dos condiciones. !== comprueba que los valores son distintos.
        if (encuentro.tipo !== 'Combate' && encuentro.tipo !== 'Jefe') {
            // Abre de nuevo el mapa.
            this.scene.start('mapScene');
            // Termina create para no dibujar esta pantalla con un tipo de encuentro incorrecto.
            return;
        }

        // Dibuja un fondo morado del tamano de la ventana de juego.
        this.add.rectangle(0, 0, 800, 600, 0x320045)
            // Coloca la esquina superior izquierda del fondo en el punto 0, 0.
            .setOrigin(0, 0);

        // Empieza usando el tipo de encuentro como titulo, por ejemplo Jefe.
        let titulo = encuentro.tipo;

        // En las batallas normales prepara el titulo con su tier.
        if (encuentro.tipo === 'Combate') {
            // El signo + une el texto con el numero del tier.
            titulo = 'Combate de Tier ' + encuentro.tier;
        }

        // Muestra el titulo en las coordenadas 40, 40 y con letra de 28 pixeles.
        this.add.text(40, 40, titulo, { fontSize: '28px' });

        // Debajo muestra el nombre del rival asignado a esta casilla.
        this.add.text(40, 90, encuentro.nombre, { fontSize: '22px' });

        //BOTON DE VUELTA AL MAPA
        //this.buttonMapa = new MenuButton("Volver al mapa", this, 0.25, 0.8, 0.36, 0x880099, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        //this.buttonMapa.setFuncionality('mapScene');
        //BOTON PARA IR AL COMBATE
        this.buttonCombate = new MenuButton("SELECCION", this, 0.5, 0.8, 0.36, 0x880099, {fontFamily: 'Georgia, "Times New Roman", Times, serif'});
        this.buttonCombate.setFuncionality(null, 
            function(datosButton = datos)
            {
                //console.log(datosButton);
                this.scene.scene.start(
                    'proto', 
                    datosButton,
                );
            }
        );

        this.events.emit('jsamvekim', )
    }

    update(t, dt)
    {
        //this.buttonMapa.update(dt);
        this.buttonCombate.update(dt);
    }
}

