import RivalInfo from "../utility/rivalinfo.js";
import PosibleRivals from "../utility/posiblerivals.js";
import InventoryData from "../selection/logicinventory/inventorydata.js";
import DropZone from "../selection/dropzones/dropzone.js";

// Esta clase contiene la pantalla del mapa y sus menus de recompensas
export default class mapScene extends Phaser.Scene{
        
    //#ListaRivales

    // Se ejecuta al crear la escena por primera vez
    constructor()
    {
        // Permite abrir el mapa con this.scene.start
        super({key: 'mapScene'});


        //Nos aseguramos de que solo se cree una vez esta información de rivales,
        //sería muy poco eficiente generarla cada vez que se crea a la escena
        this.ListaRivales = new PosibleRivals(this);
        
        //Tener accesible la informacion del inventario
        this.invent = new InventoryData(this);

    }

    // Phaser llama a preload antes de create para cargar los archivos
    preload()
    {
        // Carga el dibujo y lo identifica con el nombre fondoMapa
        this.load.image('fondoMapa', './assets/mapa.png')
    }

    // Prepara el mapa cada vez que entramos en esta escena
    // Datos contiene lo que mande la escena anterior. Si no manda nada, usamos un objeto vacio
    create(datos = {}) {
        
        
        // Aqui buscamos el nivel, la XP, las almas y el premio pendiente
        let aura = this.registry.get('aura');

        // Si todavia no hay datos de aura, creamos los valores de una partida nueva
        if (!aura) {
            InventoryData.instance.resetMejoras();
            aura = {
                // Empieza en nivel 1
                nivel: 1,
                // XP acumulada hacia el siguiente nivel
                experiencia: 0,
                // Cantidad de almas
                almas: 0,
                // Sera true cuando haya ganado el premio especial
                seleccionTier3Pendiente: false
            };

            // Guarda el estado del aura
            this.registry.set('aura', aura);
        }

        // El nivel maximo es 5
        if (aura.nivel >= 5) {
            aura.nivel = 5;
            aura.experiencia = 0;
            
            this.registry.set('aura', aura);
        }

        // Null indica que no hay ningun menu de recompensa abierto
        this.menuRecompensa = null;

        // Cámara principal
        const camara = this.cameras.main;
        // Coloca la esquina superior izquierda del dibujo
        const fondo = this.add.image(0, 0, 'fondoMapa').setOrigin(0, 0);

        // Ajusta el dibujo al ancho de la pantalla
        fondo.setScale(camara.width / fondo.width);

        // displayWidth y displayHeight son las medidas del dibujo después de escalarlo
        const anchoMapa = fondo.displayWidth;
        const altoMapa = fondo.displayHeight;

        // Limita la camara para que no se salga de los bordes del mapa
        camara.setBounds(0, 0, anchoMapa, altoMapa);

        // Empieza mostrando la parte inferior del mapa.
        // Math.max evita una posicion negativa si el mapa es más pequeño que la pantalla
        camara.scrollY = Math.max(0, altoMapa - camara.height);

        this.input.on('wheel', (puntero) => {
            // Si hay un menú abierto, termina esta funcion para bloquear la accion
            if (this.menuRecompensa !== null) return;

            camara.scrollY += puntero.deltaY;
        });

        // Cada fila guarda el ID, el centro del icono, sus salidas y su zona de clic
        // bat es Tier 1, 2bat es Tier 2 y 3bat es Tier 3
        // herr abre herramientas y mej abre la estacion de mejora
        // Hacer esta parte era un caos, le pedi a la IA que me ordenara bien los tramos, si hay un fallo es por eso
        const datosCasillas = [
            // Entrada y primeros combates.
            ['inicio', 362, 2098, ['bat1', 'bat2'], 146, 146],
            ['bat1', 178, 1934, ['herr1', 'mej1'], 54, 58],
            ['bat2', 542, 1934, ['bat4', 'herr3'], 54, 58],
            ['herr1', 119, 1781, ['bat3'], 74, 74],
            ['mej1', 254, 1788, ['2bat1', 'bat4'], 88, 48],
            ['bat3', 80, 1641, ['2bat1'], 54, 58],
            ['bat4', 425, 1722, ['2bat2'], 54, 58],
            ['herr3', 588, 1760, ['2bat2'], 74, 74],

            ['2bat1', 222, 1539, ['herr2', 'mej2'], 132, 124],
            ['2bat2', 492, 1539, ['mej2', 'bat6', '2bat3'], 132, 124],
            ['herr2', 121, 1374, ['2bat4', 'bat5'], 74, 74],
            ['mej2', 354, 1374, ['bat5', 'bat7'], 88, 48],
            ['2bat3', 664, 1411, ['herr4'], 64, 64],
            ['bat5', 234, 1240, ['2bat4', '3bat1'], 54, 58],
            ['bat6', 534, 1373, ['bat7', 'herr4'], 54, 58],
            ['bat7', 456, 1204, ['3bat1', '3bat2'], 54, 58],
            ['herr4', 665, 1210, ['3bat2'], 74, 74],

            ['2bat4', 102, 1096, ['mej4', '3bat1'], 64, 64],
            ['3bat1', 270, 923, ['2bat5', 'herr5'], 146, 142],
            ['3bat2', 565, 1020, ['herr5', 'mej3'], 146, 142],
            ['mej4', 59, 927, ['2bat5'], 88, 48],
            ['herr5', 430, 735, ['3bat3', '3bat4'], 74, 74],
            ['mej3', 600, 814, ['3bat4'], 88, 48],
            ['2bat5', 154, 769, ['2bat6', '3bat3'], 64, 64],

            ['2bat6', 54, 539, ['herr6'], 64, 64],
            ['3bat3', 270, 562, ['herr6', 'mej5'], 146, 142],
            ['3bat4', 550, 540, ['mej5', 'herr7'], 146, 142],
            ['herr6', 177, 311, ['jefe'], 74, 74],
            ['mej5', 354, 383, ['jefe'], 88, 48],
            ['herr7', 528, 314, ['jefe'], 74, 74],
            ['jefe', 362, 169, [], 176, 176]
        ];

        // Convierte cada fila en un objeto y adapta sus coordenadas al tamano del fondo
        const casillas = datosCasillas.map(([id, x, y, salidas, ancho, alto]) => ({
            id,
            x: x / fondo.width * anchoMapa,
            y: y / fondo.height * altoMapa,
            ancho: ancho / fondo.width * anchoMapa,
            alto: alto / fondo.height * altoMapa,
            salidas
        }));

        //console.log("casillas hechas");
    
        // Recupera los encuentros ya sorteados
        let encuentrosDelMapa = this.registry.get('encuentrosMapa1');
    
        // Solo hacemos el sorteo cuando comienza un mapa nuevo
        // Si falta una casilla, el reparto guardado pertenece al mapa anterior
        if (!encuentrosDelMapa || casillas.some(casilla =>
            casilla.id !== 'inicio' && !encuentrosDelMapa[casilla.id])) {

            // Cada tier tiene su propia lista de rivales de prueba
            // QUEDA HACER LOS COMBATES DE VERDAD
            /*const rivalesPorTier = {
                1: Array.from({ length: 12 }, (_, i) => 'Rival T1-' + (i + 1)),
                2: Array.from({ length: 8 }, (_, i) => 'Rival T2-' + (i + 1)),
                3: Array.from({ length: 5 }, (_, i) => 'Rival T3-' + (i + 1))
            };*/
        
            // Este objeto guardara el encuentro correspondiente a cada ID de casilla
            encuentrosDelMapa = {};
            
            // Recorre las casillas una por una para preparar sus datos o botones
            for (const casilla of casillas) {
                const id = casilla.id;
                // continue salta al siguiente elemento porque Inicio no tiene encuentro
                if (id === 'inicio') continue;
            
                // Prepara los datos del encuentro. Los combates abriran esta escena provisional
                const encuentro = { escena: 'encuentroProvisional' };
            
                if (id.startsWith('herr')) {
                    encuentro.tipo = 'Herramienta';
                } else if (id.startsWith('mej')) {
                    encuentro.tipo = 'Mejora';
                    encuentro.nombre = 'Mejora';
                } else if (id === 'jefe') {
                    encuentro.tipo = 'Jefe';
                    encuentro.nombre = 'Jefe final';
                    encuentro.tier = 3;
                    encuentro.rivalInfo = this.ListaRivales.JefeFinal;
                } else {
                    encuentro.tipo = 'Combate';
                    encuentro.tier = 1;
                
                    if (id.startsWith('2bat')) encuentro.tier = 2;
                    if (id.startsWith('3bat')) encuentro.tier = 3;
                
                    // Obtiene la lista de rivales del tier de esta casilla
                    const rivalesNTier = this.ListaRivales.getNTierArray(encuentro.tier);

                    // Sortea una posicion de la lista (Mejorable)
                    let disponible = false;
                    let subIndex = 0;
                    
                    let indice = Math.floor(Math.random() * (rivalesNTier.length - 1));
                    disponible = rivalesNTier[indice][1];
                    subIndex = indice; 


                    // Guarda el enemigo de esa posicion
                    encuentro.nombre = this.ListaRivales.getLeaderName(encuentro.tier, subIndex);

                    encuentro.rivalInfo = rivalesNTier[subIndex][0];
 
                }
            
                // Guarda este encuentro usando el ID de la casilla como nombre
                encuentrosDelMapa[id] = encuentro;
            }
        
            // Guarda todo el reparto para reutilizarlo al volver al mapa
            this.registry.set('encuentrosMapa1', encuentrosDelMapa);
        }
    
        // Recorre las casillas una por una para preparar sus datos o botones
        for (const casilla of casillas) {
            // Une cada casilla con los datos de su encuentro guardado.
            casilla.encuentro = encuentrosDelMapa[casilla.id];

            // Completa también el jefe de los mapas que ya estaban en curso.
            if (casilla.id === 'jefe' && !casilla.encuentro.rivalInfo) {
                casilla.encuentro.tier = 3;
                casilla.encuentro.rivalInfo = this.ListaRivales.JefeFinal;
            }

            // Actualiza las estaciones guardadas con el antiguo tipo Vida.
            if (casilla.id.startsWith('mej')) {
                casilla.encuentro.tipo = 'Mejora';
                casilla.encuentro.nombre = 'Mejora';
            }
        }
    
        // Lee el ID de la ultima casilla alcanzada
        const idGuardado = this.registry.get('progresoMapa');
        const casillaGuardada = casillas.find((casilla) => casilla.id === idGuardado);
    
        // Si hay una posicion guardada, coloca al jugador en esa casilla
        if (casillaGuardada) this.casillaActual = casillaGuardada;
        // En una partida nueva, la primera casilla de la lista es Inicio
        else this.casillaActual = casillas[0];
    
        // El jugador empieza quieto y todavia no ha seleccionado un camino
        this.destino = null;
    
        // Crea al janitor con un cuerpo fisico en su casilla actual
        this.janitor = this.physics.add.image(this.casillaActual.x, this.casillaActual.y, 'janitor').setScale(0.085).setOrigin(0.5, 0.75).setDepth(1);
    
        // Mueve la vista a la altura del jugador para verlo al volver de un encuentro
        camara.centerOn(camara.width / 2, this.casillaActual.y);
    
        // Recorre las casillas una por una para preparar sus datos o botones
        for (const casilla of casillas) {
            // Inicio es solo el punto de partida y no recibe un boton
            if (casilla.id === 'inicio') continue;
        
            // La zona de clic tiene el tamano de este icono en el mapa
            const boton = this.add.rectangle(
                casilla.x, casilla.y, casilla.ancho, casilla.alto, 0xffff00, 0
            );
            // Permite recibir clics en el rectangulo
            boton.setInteractive();
        
            // Esta funcion se ejecuta al pulsar el boton. Cada boton recuerda su casilla
            boton.on('pointerdown', () => {
                // Si hay un menú abierto, termina esta funcion para bloquear la accion
                if (this.menuRecompensa !== null) return;
                // Mientras el janitor esta viajando, ignora otros caminos
                if (this.destino !== null) return;
                // includes comprueba si la casilla pulsada esta en las salidas permitidas
                // El signo ! significa que, si no esta, terminamos el clic
                if (!this.casillaActual.salidas.includes(casilla.id)) return;
            
                // Recuerda el destino para que update pueda comprobar la llegada
                this.destino = casilla;
                // Da velocidad hacia la casilla a 240 pixeles por segundo
                this.physics.moveTo(this.janitor, casilla.x, casilla.y, 240);
            });
        }
        
        // Texto del botón para abandonar la partida
        const textoVolver = this.add.text(100, 60, 'Back to menu', {
            fontFamily: 'Georgia, "Times New Roman", Times, serif',
            fontSize: '25px'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(21);

        this.backbutton = this.add.rectangle(
            100, 60, textoVolver.displayWidth * 1.2,
            textoVolver.displayHeight * 1.4, 0x880099
        ).setRounded(8).setScrollFactor(0).setDepth(20);

        // Activa los clics
        this.backbutton.setInteractive();

        // Al pulsar, abre el menu principal, donde se reinician los datos de la partida
        this.backbutton.on('pointerdown', () => {
            // Si hay un menu abierto, termina esta funcion para bloquear la accion
            if (this.menuRecompensa !== null) return;

            this.scene.start('mainmenu');
        });

        // Situa el panel de aura a 20 pixeles de los bordes derecho e inferior
        const panelX = this.scale.width - 240;
        const panelY = this.scale.height - 85;

        this.add.rectangle(panelX, panelY, 220, 65, 0x320045, 0.95).setOrigin(0, 0).setScrollFactor(0).setDepth(10);

        this.textoAura = this.add.text(panelX + 12, panelY + 10, '', {
            fontFamily: 'Arial',
            fontSize: '18px',
            color: '#ffffff'
        })
            .setScrollFactor(0)
            .setDepth(11);

        // Dibuja el fondo gris de la barra de XP
        this.add.rectangle(panelX + 12, panelY + 40, 196, 12, 0x51445c).setOrigin(0, 0).setScrollFactor(0).setDepth(11);

        // Dibuja el relleno morado. Su anchura cambiara según la XP que llevas
        this.barraExperiencia = this.add.rectangle(
            panelX + 12, panelY + 40, 196, 12, 0xaa44ff
        ).setOrigin(0, 0).setScrollFactor(0).setDepth(12);

        //console.log("quedan metodos");
        // Actualiza el texto y la barra con los valores guardados.
        this.actualizarInterfazAura();
        // Si acabamos de volver de una batalla, concede su XP y prepara la eleccion de bestia.
        this.procesarRegresoCombate(datos);
        
    }

    // Actualiza los datos que ve el jugador en el panel del mapa
    actualizarInterfazAura() {
        // Lee el objeto compartido con el progreso actual del jugador
        const aura = this.registry.get('aura');
        // La siguiente subida cuesta 50, 75, 100 o 125 XP segun el nivel actual
        const experienciaNecesaria = 25 + aura.nivel * 25;

        // Muestra el nivel y la cantidad de almas del jugador
        this.textoAura.setText(
            'Nivel ' + aura.nivel + '    Almas: ' + aura.almas
        );

        if (aura.nivel >= 5) {
            // Una escala de 1 muestra la barra completa porque ya estas en el nivel maximo
            this.barraExperiencia.scaleX = 1;
        } else {
            // La division calcula la parte de barra llena
            this.barraExperiencia.scaleX = aura.experiencia / experienciaNecesaria;
        }
    }

    // Devuelve los porcentajes de cada tier que corresponden al nivel actual
    obtenerProbabilidadesAura() {

        const aura = this.registry.get('aura');
        // Probabilidades de aparición de bestias o herramientas dependiendo del nivel (Podemos cambiarlo)
        const probabilidadesPorNivel = {
            1: { tier1: 75, tier2: 24, tier3: 1 },
            2: { tier1: 60, tier2: 38, tier3: 2 },
            3: { tier1: 40, tier2: 45, tier3: 15 },
            4: { tier1: 25, tier2: 50, tier3: 25 },
            5: { tier1: 15, tier2: 45, tier3: 40 }
        };

        return probabilidadesPorNivel[aura.nivel];
    }

    // Hace el sorteo del tier que tendra una opción de recompensa
    // Realmente no usamos los datos de "tier3", pero lo pongo para que sepamos sobre 100 su probabilidad
    sortearTierRecompensa() {

        const probabilidades = this.obtenerProbabilidadesAura();
        // Genera un numero entre 0 y casi 100 para compararlo con los porcentajes
        const numero = Math.random() * 100;

        // Si cae en el primer tramo del sorteo, toca Tier 1
        if (numero < probabilidades.tier1) {
            return 1;
        }

        // Si supera el primer tramo pero cae antes de esta suma, toca Tier 2
        if (numero < probabilidades.tier1 + probabilidades.tier2) {
            return 2;
        }

        // El tramo restante del sorteo corresponde al Tier 3
        return 3;
    }

    // Prepara tres herramientas distintas y abre su menu dentro del mapa
    abrirMenuHerramientas() {

        if (this.menuRecompensa !== null) return;

        // Catalogo provisional para probar las recompensas por tier
        // FALTA HACER LAS HERRAMIENTAS REALES
        let herramientasDisponibles = [
            { id: 'martillo1', nombre: 'Martillo básico', tier: 1 },
            { id: 'alicates1', nombre: 'Alicates básicos', tier: 1 },
            { id: 'martillo2', nombre: 'Martillo reforzado', tier: 2 },
            { id: 'sierra2', nombre: 'Sierra reforzada', tier: 2 },
            { id: 'martillo3', nombre: 'Martillo mágico', tier: 3 },
            { id: 'sierra3', nombre: 'Sierra mágica', tier: 3 }
        ];

        const opciones = [];

        // Repite el sorteo tres veces, una por cada opcion del menu
        for (let i = 0; i < 3; i++) {
            // Sortea el tier con las probabilidades del nivel actual
            const tierElegido = this.sortearTierRecompensa();
            let candidatas = herramientasDisponibles.filter(
                herramienta => herramienta.tier === tierElegido
            );

            // Si ese tier se ha agotado, elige entre las herramientas restantes
            if (candidatas.length === 0) {
                candidatas = herramientasDisponibles;
            }

            // Elige una posicion aleatoria dentro de las candidatas
            const indice = Math.floor(Math.random() * candidatas.length);
            const herramienta = candidatas[indice];

            // Conserva todas las herramientas excepto la elegida
            herramientasDisponibles = herramientasDisponibles.filter(
                disponible => disponible.id !== herramienta.id
            );

            opciones.push(herramienta);
        }

        // Usa el menú común para mostrar las tres herramientas
        this.abrirMenuRecompensa('Elige una herramienta', opciones);
    }

    abrirBancoMejoras(pagina = 0, nombreBestia = null, mensaje = '') {
        if (this.menuRecompensa !== null) return;
        const aura = this.registry.get('aura');
        const bancoId = this.casillaActual.id;
        const cx = this.scale.width / 2;
        const cy = this.scale.height / 2;
        const menu = this.menuRecompensa = this.add.group();
        const cerrar = () => {
            if (this.menuRecompensa !== menu) return false;
            this.menuRecompensa = null;
            menu.destroy(true);
            return true;
        };
        const mostrar = (paginaNueva, bestiaNueva = null, aviso = '') => {
            if (cerrar()) this.abrirBancoMejoras(paginaNueva, bestiaNueva, aviso);
        };
        const texto = (x, y, contenido, size = 20, color = '#ffffff') => {
            const label = this.add.text(x, y, contenido, {
                fontFamily: 'Arial', fontSize: `${size}px`, color,
                align: 'center', wordWrap: {width: 660}
            }).setOrigin(0.5).setScrollFactor(0).setDepth(103);
            menu.add(label);
        };
        const boton = (x, y, etiqueta, accion, disponible = true, ancho = 200) => {
            const fondo = this.add.rectangle(x, y, ancho, 66, disponible ? 0x880099 : 0x51445c)
                .setScrollFactor(0).setDepth(102);
            menu.add(fondo);
            texto(x, y, etiqueta, 19, disponible ? '#ffffff' : '#bbb4bf');
            if (disponible) {
                fondo.setInteractive({useHandCursor: true});
                fondo.on('pointerdown', () => {
                    if (this.menuRecompensa === menu) accion();
                });
            }
        };
        const sombra = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 0x000000, 0.7)
            .setOrigin(0, 0).setScrollFactor(0).setDepth(100).setInteractive();
        const panel = this.add.rectangle(cx, cy, 740, 520, 0x320045).setScrollFactor(0).setDepth(101);
        menu.addMultiple([sombra, panel]);
        texto(cx, cy - 215, 'Banco de mejoras', 28);
        texto(cx, cy - 175, `Almas disponibles: ${aura.almas}`);
        boton(cx + 240, cy + 215, 'Salir', cerrar, true, 160);

        if (this.invent.bancoUsado(bancoId)) {
            texto(cx, cy - 20, mensaje || 'Ya has comprado una mejora en este banco.', 22);
            texto(cx, cy + 45, 'La mejora se aplicará en tus siguientes combates.');
            return;
        }
        if (nombreBestia !== null) {
            const mejora = this.invent.getMejoraBestia(nombreBestia);
            texto(cx, cy - 120, nombreBestia, 24);
            texto(cx, cy - 80, `Mejoras acumuladas: +${mejora.vida} Vida · +${mejora.ataque} Ataque · +${mejora.defensa} Defensa`, 17);
            Object.entries(InventoryData.mejoras).forEach(([tipo, opcion], index) => {
                const coste = this.invent.getCosteMejora(nombreBestia, tipo);
                boton(cx + (index - 1) * 220, cy, `${opcion.texto}\n${coste} ${coste === 1 ? 'alma' : 'almas'}`, () => {
                    const resultado = this.invent.comprarMejora(nombreBestia, tipo, aura, bancoId);
                    if (resultado.ok) {
                        this.registry.set('aura', aura);
                        this.actualizarInterfazAura();
                    }
                    mostrar(pagina, nombreBestia, resultado.mensaje);
                }, aura.almas >= coste);
            });
            texto(cx, cy + 100, mensaje || 'Una compra por banco. Cada compra encarece en 1 alma las próximas mejoras de esta bestia.', 18);
            boton(cx - 240, cy + 215, 'Volver', () => mostrar(pagina), true, 160);
            return;
        }

        const bestias = this.invent.getBestiasParaMejorar();
        if (bestias.length === 0) {
            texto(cx, cy, 'Todavía no tienes bestias en el inventario.');
            return;
        }
        const paginas = Math.ceil(bestias.length / 6);
        pagina = Math.max(0, Math.min(pagina, paginas - 1));
        texto(cx, cy - 125, 'Elige la bestia que quieres mejorar');
        bestias.slice(pagina * 6, pagina * 6 + 6).forEach((nombre, index) => {
            boton(cx + (index % 3 - 1) * 220, cy - 50 + Math.floor(index / 3) * 90,
                nombre, () => mostrar(pagina, nombre));
        });
        texto(cx, cy + 120, `Página ${pagina + 1} de ${paginas}`, 18);
        if (paginas > 1) {
            boton(cx - 240, cy + 215, 'Anterior', () => mostrar(pagina - 1), pagina > 0, 160);
            boton(cx, cy + 215, 'Siguiente', () => mostrar(pagina + 1), pagina + 1 < paginas, 160);
        }
    }

    // Menú común para herramientas, mejoras y bestias
    // alElegir es una funcion opcional que se ejecuta después de elegir
    abrirMenuRecompensa(titulo, opciones, alElegir) {
        // Si hay un menú abierto, termina esta función para bloquear la acción
        if (this.menuRecompensa !== null) return;

        const ancho = this.scale.width;
        const alto = this.scale.height;

        // Agrupa los elementos para destruirlos juntos al cerrar
        this.menuRecompensa = this.add.group();

        const sombra = this.add.rectangle(
            0, 0, ancho, alto, 0x000000, 0.7
        ).setOrigin(0, 0).setScrollFactor(0).setDepth(100);
        sombra.setInteractive();

        const panel = this.add.rectangle(
            ancho / 2, alto / 2, 720, 320, 0x320045
        ).setScrollFactor(0).setDepth(101);

        const textoTitulo = this.add.text(
            ancho / 2, alto / 2 - 100, titulo, {
                fontFamily: 'Arial',
                fontSize: '26px',
                color: '#ffffff'
            }
        ).setOrigin(0.5).setScrollFactor(0).setDepth(102);

        // Guarda estos elementos en el grupo para poder borrarlos juntos al cerrar
        this.menuRecompensa.addMultiple([sombra, panel, textoTitulo]);

        // Crea un boton por cada opcion
        for (let i = 0; i < opciones.length; i++) {
            const opcion = opciones[i];
            const x = ancho / 2 + (i - (opciones.length - 1) / 2) * 220;
            const y = alto / 2 + 20;
 
            const boton = this.add.rectangle(x, y, 200, 100, 0x880099).setScrollFactor(0).setDepth(102);
            boton.setInteractive({ useHandCursor: true });
//bleh
            let etiqueta = opcion.nombre;
            // Anade el tier solo si existe. El boton de mejora no tiene tier
            if (opcion.tier !== undefined) {
                etiqueta += '\nTier ' + opcion.tier;
            }

            const texto = this.add.text(x, y, etiqueta, {
                fontFamily: 'Arial',
                fontSize: '20px',
                color: '#ffffff',
                wordWrap: { width: 180 },
                align: 'center'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(103);

            this.menuRecompensa.addMultiple([boton, texto]);

            boton.on('pointerdown', () => {
                if (this.menuRecompensa === null) return;

                this.menuRecompensa.destroy(true);
                this.menuRecompensa = null;

                if (alElegir) {
                    alElegir(opcion);
                }
            });
        }
    }

    // Concede XP y almas una sola vez por batalla y prepara su recompensa al volver al mapa
    procesarRegresoCombate(datos) {
        // Recupera las recompensas guardadas
        const recompensas = this.registry.get('recompensasCombateMapa1') || {};
        // La escena provisional envia este dato al pulsar Volver al mapa
        const resultado = datos.combateCompletado;
        // Consulta el encuentro de la casilla en la que esta el jugador
        const encuentro = this.casillaActual.encuentro;

        // Solo concede XP y almas si volvemos de este combate y aun no tiene recompensa
        if (resultado && resultado.casillaId === this.casillaActual.id &&
            encuentro && encuentro.tipo === 'Combate' &&
            !recompensas[this.casillaActual.id]) {
            // Cantidad de XP que entrega cada tipo de batalla
            // Podemos cambiarlo
            const experienciaPorTier = { 1: 30, 2: 65, 3: 110 };
            // Lee el premio de XP que corresponde al tier del encuentro
            const experiencia = experienciaPorTier[encuentro.tier];

            // Comprueba que existe una cantidad de XP para ese tier
            if (experiencia !== undefined) {
                this.ganarExperiencia(experiencia);

                const aura = this.registry.get('aura');
                aura.almas += encuentro.tier;
                this.registry.set('aura', aura);
                
                this.actualizarInterfazAura();
                
                recompensas[this.casillaActual.id] = {
                    
                    opciones: this.sortearBestias(),
                    // Todavia queda pendiente que el jugador elija una bestia
                    recogida: false
                };
                this.registry.set('recompensasCombateMapa1', recompensas);
            }
        }

        // Abre la eleccion pendiente
        this.abrirMenuBestias();
    }

    // Crea las tres opciones de bestias
    // Con null se sortea el tier de cada una. Si recibe 3, todas seran de Tier 3
    sortearBestias(tierFijo = null) {
        
        // Solo incluye las criaturas disponibles actualmente como recompensa.
        const disponibles = InventoryData.INVERSEtags.map(nombre => ({nombre, tier: InventoryData.tiers[nombre]}));
        const poseidas = new Set(this.invent.getBestiasParaMejorar());
        // Empieza una lista vacia donde guardaremos las tres opciones que se mostraran
        const opciones = [];

        // Repite el sorteo tres veces, una por cada opcion del menu
        for (let i = 0; i < 3; i++) {
            // Empieza con el tier fijo, si quien llamo al metodo indico uno
            let tier = tierFijo;
            // Si no hay tier fijo, lo sortea usando el nivel de aura
            if (tier === null) {
                tier = this.sortearTierRecompensa();
            }

            // Respeta el tier sorteado y prioriza criaturas que todavía no tienes.
            const candidatas = disponibles.filter(bestia => bestia.tier === tier);
            const nuevas = candidatas.filter(bestia => !poseidas.has(bestia.nombre));
            const grupo = nuevas.length > 0 ? nuevas : candidatas;
            const bestia = grupo[Math.floor(Math.random() * grupo.length)];
            // Evita repetir una criatura dentro de las tres opciones.
            disponibles.splice(disponibles.indexOf(bestia), 1); 
            opciones.push(bestia);
        }

        // Devuelve las tres bestias que se mostraran
        return opciones;
    }

    // Muestra primero la recompensa del combate y después el premio especial de nivel, si lo hay
    abrirMenuBestias() {
        if (this.menuRecompensa !== null) return;

        // Recupera las recompensas guardadas
        const recompensas = this.registry.get('recompensasCombateMapa1') || {};
        // Busca la recompensa de esta casilla en concreto
        const recompensa = recompensas[this.casillaActual.id];
        // Lee el objeto compartido con el progreso actual del jugador
        const aura = this.registry.get('aura');
        // Si el combate no tiene una elección pendiente, podemos atender el premio de nivel
        const esPremioNivel = !recompensa || recompensa.recogida;
        let opciones;
        let titulo = 'Elige una bestia';

        // Esta rama gestiona la bestia extra por alcanzar el nivel 5
        if (esPremioNivel) {
            // Si tampoco hay premio de nivel pendiente, no hay nada que mostrar
            if (!aura.seleccionTier3Pendiente) return;

            // Sortea el premio especial solo una vez y guarda sus opciones hasta recogerlo
            if (!aura.opcionesTier3Pendientes) {
                // Pasar 3 obliga a que las tres opciones sean de Tier 3
                aura.opcionesTier3Pendientes = this.sortearBestias(3);
                // Guarda el estado del aura para que otras escenas puedan recuperarlo
                this.registry.set('aura', aura);
            }

            opciones = aura.opcionesTier3Pendientes;
            titulo = 'Premio de nivel 5: elige una bestia';
        } else {
            // Usa las opciones que quedaron guardadas para el combate
            opciones = recompensa.opciones;
        }
        
        this.abrirMenuRecompensa(titulo, opciones, bestia => {
            // Recupera la lista de bestias ganadas durante la partida, o crea una lista vacia
            this.bestias = this.registry.get('bestiasRecompensadas') || [];
            // Guarda los datos de la bestia elegida.
            // Falta conectarlos con el inventario real de combate
            this.bestias = [bestia];
            this.registry.set('bestiasRecompensadas', this.bestias);
            //console.log(this.bestias[0])
            this.invent.addBeastInventory(this.bestias[0].nombre);

            // Esta rama gestiona la bestia extra por alcanzar el nivel 5
            if (esPremioNivel) {
                // Marca el premio especial como recogido para no entregarlo otra vez
                aura.seleccionTier3Pendiente = false;
                // Borra las opciones temporales del premio ya recogido
                delete aura.opcionesTier3Pendientes;
                this.registry.set('aura', aura);
            } else {
                // Marca como recogida la recompensa normal de esta batalla
                recompensa.recogida = true;
                this.registry.set('recompensasCombateMapa1', recompensas);
            }

            this.abrirMenuBestias();
        });
    }

    // Suma la XP recibida, sube los niveles necesarios y entrega los premios correspondientes
    ganarExperiencia(cantidad) {
        // Lee el objeto compartido con el progreso actual del jugador
        const aura = this.registry.get('aura');

        if (aura.nivel >= 5) return;// En el nivel maximo termina sin seguir acumulando experiencia

        aura.experiencia += cantidad;

        // Costes para subir: 50, 75, 100 y 125 XP
        // Se puede cambiar
        let experienciaNecesaria = 25 + aura.nivel * 25;

        // Repite las subidas mientras quede suficiente XP y aun no hayas llegado al nivel 5
        while (aura.nivel < 5 && aura.experiencia >= experienciaNecesaria) {
            // Resta el coste de esta subida
            aura.experiencia -= experienciaNecesaria;
            aura.nivel += 1;

            // Esto podemos cambiarlo, por balanceo puede que 5 no sea una cantidad adecuada
            if (aura.nivel === 3) {
                aura.almas += 5;
            }

            // Al llegar al nivel 5 deja pendiente la seleccion extra de Tier 3
            if (aura.nivel === 5) {
                aura.seleccionTier3Pendiente = true;
                //console.log('Tienes pendiente elegir una bestia de Tier 3');
            }

            experienciaNecesaria = 25 + aura.nivel * 25;
        }

        // Al llegar al nivel 5 deja pendiente la seleccion extra de Tier 3
        if (aura.nivel === 5) {
            aura.experiencia = 0;
        }

        this.registry.set('aura', aura);
        this.actualizarInterfazAura();

        // Al llegar al nivel 5 deja pendiente la seleccion extra de Tier 3
        /*if (aura.nivel === 5) {
            console.log('Nivel 5: nivel maximo alcanzado');
        } else {
            console.log(
                'Nivel: ' + aura.nivel +
                ' | XP: ' + aura.experiencia + '/' + experienciaNecesaria
            );
        }*/
    }

    
    update(t, dt) {
        
        if (this.destino === null) return;

        const dx = this.destino.x - this.janitor.x;
        const dy = this.destino.y - this.janitor.y;

        // Aceptar 3 pixeles de margen evita exigir que coincidan exactamente entre dos fotogramas
        // No se si hacerlo por físicas fue lo correcto, puede que innecesario 
        if (Math.hypot(dx, dy) <= 3) {

            this.janitor.body.reset(this.destino.x, this.destino.y);
            this.casillaActual = this.destino;
            this.destino = null;

            this.registry.set('progresoMapa', this.casillaActual.id);

            // Consulta el encuentro de la casilla en la que esta el jugador
            const encuentro = this.casillaActual.encuentro;
            if (encuentro) {
                // Las herramientas abren su menú dentro del mapa
                if (encuentro.tipo === 'Herramienta') {
                    this.abrirMenuHerramientas();
                // Abre el banco para comprar una mejora de una bestia.
                } else if (encuentro.tipo === 'Mejora') {
                    this.abrirBancoMejoras();
                } else {
                    // Los combates y el jefe abren la escena provisional y reciben estos datos
                    this.scene.start(encuentro.escena, {
                        encuentro,
                        // Indica desde que casilla salimos para reconocerla cuando volvamos
                        casillaId: this.casillaActual.id
                    });
                }
            }
        }

       this.backbutton.update(dt);
    }
}
