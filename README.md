# Janitor, the Rotator

Juego de estrategia 2D ambientado en una escuela de magia, con combates automáticos y equipos de bestias organizados en una formación pentagonal.

Proyecto universitario desarrollado por el **Grupo 05** en la **Universidad Complutense de Madrid**.

## Jugar

https://camilosandovalsanchez.github.io/Grupo05_PVLI/

## Descripción

Eres el conserje de una escuela de magia. Un grupo de atacantes asalta la escuela y te roba el anillo de compromiso. Durante el asalto descubres que posees un aura capaz de domar bestias mágicas, que te acompañarán en tu lucha por recuperar lo que te han quitado.

La propuesta combina el combate automático con la construcción de un equipo de criaturas. Durante las batallas, las bestias atacan por sí solas: tu intervención consiste en rotar el pentágono para cambiar qué criaturas están en primera línea y cuáles permanecen en la retaguardia. El objetivo de cada combate es derrotar al líder enemigo antes de que caiga el tuyo.

## Versión actual

El proyecto está en desarrollo. El código incluye:

- Combate automático entre equipos de bestias, con estadísticas y tipos elementales.
- Rotación de las formaciones mediante botones y un tiempo de espera entre giros.
- Bestias con diferentes formas de ataque y habilidades.
- Un mapa con rutas, encuentros y menús de recompensas.
- Progresión de aura con experiencia, niveles y almas.
- Pantallas de victoria y derrota en combate.

Quedan por integrar bastantes mecánicas de las bestias, las herramientas y las mejoras reales. El combate generado desde el mapa utiliza por ahora un equipo fijo para el jugador.

## Controles básicos

- **Ratón:** interactuar con los botones, el mapa y los menús.
- **Botones de giro en combate:** rotar la formación en sentido horario o antihorario cuando termine su tiempo de espera.
- **Rueda del ratón en el mapa:** desplazarse por el recorrido.

## Capturas del juego

### Menú principal

![Menú principal de Janitor, the Rotator](images/captura-menu.png)

### Combate

![Combate entre dos equipos de bestias en formación pentagonal](images/captura-combate.png)

### Victoria

![Pantalla de victoria tras ganar un combate](images/captura-victoria.png)

### Derrota

![Pantalla de derrota con la opción de volver al menú](images/captura-derrota.png)


## Equipo de desarrollo

- Camilo Sandoval Sánchez.
- Miguel Gómez García.
- Sergio Higuera Gil.
- Ángel Seijas de Ema.

## Tecnología y estructura

Desarrollado con **JavaScript**, **Phaser**, **HTML** y **CSS** para ejecutarse en el navegador.

- `index.html`: página del proyecto y contenedor del juego.
- `src/`: código JavaScript, escenas y lógica del juego.
- `assets/`: recursos gráficos del juego.
- `css/`: estilos de la página web.
- `images/`: imágenes de documentación y capturas.
- [GDD.md](GDD.md): documento de diseño del juego.
- [architecture.md](architecture.md): organización del código y diagramas de arquitectura.
- [assets.md](assets.md): dirección artística, inventario de recursos y autoría.

## Enlaces

- [Instagram del proyecto](https://www.instagram.com/janitor_therotator/).
- [Repositorio en GitHub](https://github.com/CamiloSandovalSanchez/Grupo05_PVLI).
