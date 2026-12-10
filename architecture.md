# Arquitectura de Janitor, the Rotator

Este documento describe la organización del código de la versión actual. El diseño de las mecánicas y del contenido se recoge en el [GDD](GDD.md).

## 1. Tecnologías y arranque

El juego utiliza JavaScript (Phaser, HTML y CSS) . No necesita un proceso de compilación: los módulos se cargan desde el navegador mediante un servidor web.

[index.html](index.html) carga la biblioteca local de Phaser, define el contenedor `juego` y carga [src/game.js](src/game.js). Este módulo crea `Phaser.Game`, configura un área de juego de 800 × 600 y registra las escenas. La primera escena es el menú principal.

## 2. Organización del proyecto

| `src/scenes/` | Pantallas del juego, navegación y preparación de encuentros. |
| `src/managers/` | Creación de entidades y control del estado del combate. |
| `src/combat/` | Formaciones pentagonales, bestias y líderes. |
| `src/health/` | Vida, defensa, recepción de daño y curación. |
| `src/attack/` | Temporización de ataques y elección de objetivos. |
| `src/attack/beastexclusives/` | Comportamientos específicos de criaturas. Algunas clases heredan de `Beast` y otras de `AttackHandler`. |
| `src/utility/` | Tipos elementales, datos de ataques y muertes, y configuraciones de rivales. |
| `src/render/` | Contenedores visuales, botones y texto ajustable. |
| `src/render/filldisplay/` | Barras de vida, progreso de ataques y botones de rotación. |
| `src/selection/` | Prototipo de selección mediante cartas arrastrables y zonas de destino. |
| `src/lib/` | Biblioteca de Phaser incluida en el proyecto. |
| `assets/` | Recursos gráficos utilizados por el juego. |
| `images/` | Imágenes de documentación y capturas. |
| `css/` | Presentación de la página web. |

## 3. Diagrama de los componentes principales

Las flechas indican uso, creación o comunicación entre componentes; los textos de las relaciones concretan su función.

```mermaid
flowchart TD
    HTML["index.html"] --> BOOT["game.js / Phaser.Game"]
    BOOT --> SCENES["Escenas de Phaser"]
    SCENES -->|preparan entidades| EM["EntityManager"]
    SCENES -->|controlan el combate| GM["GameManager"]
    SCENES -->|crean y actualizan| P["Pentagon"]
    SCENES -->|guardan progreso entre escenas| REG["Phaser Registry"]
    RI["RivalInfo"] -->|construye el equipo con| EM
    EM -->|crea| B["Beast"]
    EM -->|crea| TL["TeamLeader"]
    P -->|contiene hasta cinco| B
    P -->|contiene uno| TL
    P -->|fin de batalla| GM
    B --> H["HasHealth"]
    TL --> H
    B --> A["AttackHandler y variantes"]
    TL --> A
    A --> AI["AttackInfo"]
    H --> DI["DeathInfo"]
    AI --> E["Element"]
    H --> E
    B --> V["Sprites y barras"]
    TL --> V
    P --> V
    RB["RotateButton"] -->|solicita un giro| P
```

## 4. Escenas y navegación

| [mainmenu.js](src/scenes/mainmenu.js) | Carga los recursos comunes y ofrece acceso al combate de prueba, mapa y créditos. Al entrar, reinicia los datos de partida del registro. |
| [mapscene.js](src/scenes/mapscene.js) | Gestiona las casillas conectadas, los encuentros, las recompensas y la progresión de aura. |
| [encounterscene.js](src/scenes/encounterscene.js) | Muestra la información del encuentro y permite abrir su combate o volver al mapa. Su clave de escena es `encuentroProvisional`. |
| [gencombat.js](src/scenes/gencombat.js) | Construye un combate con el rival recibido desde el mapa y un equipo fijo para el jugador. |
| [combatscene.js](src/scenes/combatscene.js) | Proporciona un combate de prueba con equipos definidos en el código, accesible mediante START. |
| [creditscene.js](src/scenes/creditscene.js) | Muestra los autores y permite volver al menú. |

```mermaid
flowchart LR
    MENU["Menú principal"] -->|START| TEST["Combate de prueba"]
    MENU -->|MAP| MAP["Mapa"]
    MENU -->|CREDITOS| CREDITS["Créditos"]
    CREDITS --> MENU
    TEST -->|volver al menú o resultado| MENU
    MAP -->|casilla de combate| ENCOUNTER["Encuentro"]
    ENCOUNTER -->|Volver al mapa| MAP
    ENCOUNTER -->|COMBAT| COMBAT["Combate del mapa"]
    COMBAT -->|victoria y Continuar| MAP
    COMBAT -->|derrota y Volver al menú| MENU
```

El resultado del combate se resuelve en `GameManager`. En los encuentros normales ganados, la vuelta al mapa incluye `combateCompletado.casillaId`, que identifica la casilla para conceder su recompensa.

## 5. Gestores y creación de entidades

[EntityManager](src/managers/entitymanager.js) centraliza las etiquetas y la construcción de criaturas y líderes. Sus métodos `spawnBeast` y `spawnLeader` crean los objetos de vida, ataque y representación visual que necesita cada entidad. Conserva una instancia compartida y actualiza la escena utilizada para construir los objetos al volver a instanciarse.

[RivalInfo](src/utility/rivalinfo.js) guarda el tier y los nombres del líder y de las cinco bestias de un rival. `buildRivalConfig()` utiliza `EntityManager` para convertir esa configuración en entidades. [PosibleRivals](src/utility/posiblerivals.js) proporciona las listas de rivales que utiliza el mapa.

[GameManager](src/managers/gamemanager.js) también conserva una instancia compartida. Guarda la escena de combate activa y si la batalla puede actualizarse. `endBattle()` detiene el combate y muestra el resultado con el botón de continuación correspondiente.

Existe además [SceneManager](src/managers/scenemanager.js), pero su método `loadMainMenu()` está vacío. La navegación actual se realiza mediante `scene.start()` de Phaser.

## 6. Modelo de combate

[Pentagon](src/combat/pentagon.js) agrupa un líder, hasta cinco bestias, sus botones de giro y la referencia al pentágono rival. Las posiciones lógicas de las bestias se numeran del 1 al 5; el array interno utiliza índices del 0 al 4. Las posiciones 1, 2 y 3 forman el frente.

[Beast](src/combat/beast.js) coordina el objeto de vida, el controlador de ataque y los componentes visuales de una criatura. Recibe su pentágono después de construirse; al asignarlo se registra para escuchar sus rotaciones. [TeamLeader](src/combat/teamleader.js) coordina los componentes del líder y comunica su muerte al pentágono.

[HasHealth](src/health/hashealth.js) mantiene la vida máxima y actual, la defensa y el elemento. Aplica el daño y los multiplicadores elementales, permite curar y emite la muerte. [AttackHandler](src/attack/attackhandler.js) acumula el tiempo entre ataques y utiliza [AttackInfo](src/utility/attackinfo.js) para representar el daño, el tipo de ataque y los datos de origen y destino. Sus variantes implementan distintas formas de atacar. [Element](src/utility/element.js) representa los tipos y sus relaciones de fortaleza y debilidad.

En cada actualización, la escena llama a `update(dt)` de ambos pentágonos. Si la batalla está activa, estos actualizan sus bestias y los tiempos de rotación. El controlador de ataque de cada bestia acumula tiempo y lanza el ataque cuando alcanza su intervalo. El pentágono que lo recibe distribuye el daño según las posiciones y el tipo de ataque.

La lógica y los gráficos están conectados: `Beast`, `TeamLeader` y `Pentagon` contienen referencias a objetos visuales de Phaser y actualizan barras y animaciones. No hay una separación completa entre simulación y presentación.

## 7. Comunicación mediante eventos

| `AttackHandler` | `attack` | La entidad recibe un `AttackInfo` y dirige el ataque al pentágono correspondiente. |
| `AttackHandler` | `heal` | La bestia recibe la cantidad de curación. |
| `HasHealth` | `death` | La entidad completa el `DeathInfo` y ejecuta su respuesta a la muerte. |
| `Pentagon` | `RotationEvent` | Las bestias asignadas ejecutan su comportamiento de cambio de posición. |
| `GameManager` | `BattleStarted` | Permite activar `beginBattle()` mediante `startBattle()`. |
| Eventos de la escena | `death` | Difunde la información de muerte de una entidad dentro de la escena. |

Las clases de lógica utilizan `EventTarget`, `Event` y `CustomEvent` del navegador. La difusión de muertes a través de `scene.events` utiliza el sistema de eventos de Phaser. La ruta actual de los combates inicializa el gestor con la batalla activa; la existencia de `BattleStarted` no implica que todas las habilidades de inicio estén conectadas en las escenas.

## 8. Estado entre escenas

El mapa utiliza el registro compartido de Phaser (`this.registry`) para mantener el estado durante la sesión:

| `aura` | Nivel, experiencia, almas y elecciones pendientes de nivel. |
| `progresoMapa` | Identificador de la casilla alcanzada. |
| `encuentrosMapa1` | Encuentros asignados al mapa, para reutilizarlos al regresar. |
| `recompensasCombateMapa1` | Estado de las recompensas de combate, para evitar concederlas de nuevo. |
| `bestiasRecompensadas` | Bestias elegidas como recompensa, pendientes de integrarse en el inventario real de combate. |

Es estado en memoria: este mecanismo no constituye un guardado persistente al cerrar o recargar la página. El menú principal elimina estas claves al entrar.

## 9. Interfaz y componentes en desarrollo

[SpriteContainer](src/render/spritecontainer.js) reúne la imagen y las animaciones de una entidad. `HealthBar` y `BuildupBar` representan su vida y el progreso de ataque. `RotateButton` muestra el tiempo de espera del giro y comunica las pulsaciones al pentágono. Estos elementos reutilizan `FillDisplay`, `FillSprite` y `FitText`. [MenuButton](src/render/menubutton.js) permite asociar un botón a una escena o a una función.

El directorio `selection/` contiene cartas arrastrables, inventario y zonas de selección. `PentagonSelector` puede colocar una bestia en una posición mediante `EntityManager`. La escena [ProtoSelection](src/scenes/protoselection.js) se importa en `game.js`, pero no forma parte del array de escenas registradas.

La integración del inventario y las recompensas con los equipos de combate, las herramientas, las mejoras y varias habilidades de bestias sigue en desarrollo. Estos elementos no deben interpretarse como funciones terminadas por aparecer en la estructura del proyecto o en el GDD.

La casilla de jefe utiliza un equipo pentagonal provisional definido como `JefeFinal` en `PosibleRivals`. Se ejecuta mediante `genCombat`, como los encuentros normales, y al ganar muestra una victoria final con vuelta al menú.
