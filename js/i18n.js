(() => {
  const STORAGE_KEY = "plutonium_lang";
  const SUPPORTED = ["en", "es"];

  // 1. Diccionario organizado por secciones (inglés -> español)
  const PHRASES_ES = {
    // Navegación y acciones generales
    "Features": "Funciones",
    "ClickGUI": "ClickGUI",
    "Screenshots": "Capturas",
    "Install": "Instalación",
    "Installation": "Instalación",
    "Changelog": "Cambios",
    "Development": "Desarrollo",
    "Download": "Descargar",
    "Download Now": "Descargar ahora",
    "See features": "Ver funciones",
    "See all features": "Ver todas las funciones",
    "Try the ClickGUI": "Prueba la ClickGUI",
    "Reset": "Restablecer",
    "Back to home": "Volver al inicio",
    "On this page": "En esta página",
    "Client": "Cliente",
    "Support": "Soporte",
    "Project": "Proyecto",
    "Not affiliated with Mojang Studios or Microsoft.": "No afiliado a Mojang Studios ni a Microsoft.",

    // Hero y portada
    "A Minecraft hacked client built for anarchy servers.": "Un hacked client de Minecraft creado para servidores anárquicos.",
    "Made for the way you play": "Hecho para tu forma de jugar",
    "Eight module categories and a set of tools around them, so you spend less time setting up and more time playing.": "Ocho categorías de módulos y herramientas a su alrededor, para que pierdas menos tiempo configurando y juegues más.",
    "A navigation “bot” for the Nether that flies your elytra using Baritone. It doesn’t need the world seed, so you can set off on long trips even on servers where the seed is unknown.": "Un “bot” de navegación para el Nether que vuela tu élitro usando Baritone. No necesita la semilla del mundo, así que puedes hacer viajes largos incluso en servidores donde se desconoce.",
    "Automates item frame duplication on servers such as xbxt.xyz and 8b8t.me. Let the module handle the duplication instead of relying on external tools.": "Automatiza la duplicación con marcos de ítems en servidores como xbxt.xyz y 8b8t.me. Deja que el módulo se encargue sin depender de herramientas externas.",
    "Import your configurations without setting everything up again. Save profiles and bring in only the categories you want, with or without your keybinds.": "Importa tus configuraciones sin volver a ajustarlo todo. Guarda perfiles y trae solo las categorías que quieras, con o sin tus atajos.",
    "Account Switcher": "Cambiador de cuentas",
    "Keep Microsoft and offline accounts in one list and switch in a click.": "Guarda cuentas Microsoft y offline en una lista y cambia con un clic.",
    "Proxy support": "Soporte de proxies",
    "Route new server connections through HTTP or SOCKS5.": "Envía las nuevas conexiones a servidores por HTTP o SOCKS5.",
    "Highly customizable ClickGUI": "ClickGUI muy personalizable",
    "Change size, style, colors, corners and animations, with custom backgrounds.": "Cambia tamaño, estilo, colores, esquinas y animaciones, con fondos personalizados.",
    "Places and detonates End Crystals automatically, so you can keep the pressure on in crystal fights.": "Coloca y detona cristales del End automáticamente para mantener la presión en los combates.",
    "Rerolls a villager’s trades for you until you get the offer you’re looking for.": "Renueva los intercambios de un aldeano hasta conseguir la oferta que buscas.",
    "Places and mines Ender Chests automatically to farm obsidian.": "Coloca y pica cofres de Ender automáticamente para farmear obsidiana.",
    "Integrated Baritone": "Baritone integrado",
    "Baritone comes built into the client, ready for pathfinding and automated travel.": "Baritone viene incluido en el cliente, listo para buscar rutas y viajar automáticamente.",
    "Automates highway building, so you can extend your routes without placing every block by hand.": "Automatiza la construcción de autopistas para ampliar tus rutas sin colocar cada bloque a mano.",
    "See it in action": "Míralo en acción",
    "Click any image to enlarge it.": "Haz clic en una imagen para ampliarla.",
    "Get started in minutes": "Empieza en minutos",
    "Ready to try Plutonium?": "¿Listo para probar Plutonium?",
    "Download the latest version and join the anarchy.": "Descarga la última versión y únete a la anarquía.",
    "A client built for anarchy.": "Un cliente creado para la anarquía.",

    // FAQ / Instalación
    "Frequently asked questions about Plutonium.": "Preguntas frecuentes sobre Plutonium.",
    "What is Plutonium?": "¿Qué es Plutonium?",
    "A Minecraft hacked client built for anarchy servers.":"Un hacked client de Minecraft creado para servidores anárquicos.",
    "Which Minecraft version does it support?": "¿Qué versión de Minecraft admite?",
    "Minecraft Java Edition 26.3 with Fabric Loader.": "Minecraft Java Edition 26.3 con Fabric Loader.",
    "How do I install it?": "¿Cómo lo instalo?",
    "Follow the steps in the installation guide.": 'Sigue los pasos de la <a href="installation.html">guía de instalación</a>.',
    "How do I open the ClickGUI?": "¿Cómo abro la ClickGUI?",
    "Press Right Shift while in game.": "Pulsa Shift derecho dentro del juego.",
    "Do I need to install Baritone?": "¿Tengo que instalar Baritone?",
    "No. Baritone comes built into the client.": "No. Baritone viene incluido en el cliente.",
    "Can I import my configurations?": "¿Puedo importar mis configuraciones?",
    "Yes. You can import only the categories you want, with or without keybinds.": "Sí. Puedes importar solo las categorías que quieras, con o sin atajos.",
    "Can I get banned for using it?": "¿Me pueden banear por usarlo?",
    "It is made for anarchy servers. Using it on servers that forbid hacked clients can get you banned.": "Está hecho para servidores anárquicos. Si lo usas en servidores que prohíben estos clientes, te pueden banear.",
    "Where do I report a bug?": "¿Dónde informo de un error?",
    "Open an issue on GitHub.": 'Abre un issue en <a href="https://github.com/axlwhoo/plutonium-client/issues">GitHub</a>.',
    "Want to try Plutonium?": "¿Quieres probar Plutonium?",
    "Get Plutonium running in a few minutes.": "Pon Plutonium en marcha en pocos minutos.",
    "1. Requirements": "1. Requisitos",
    "Fabric Loader for Minecraft 26.3.": '<a href="https://fabricmc.net/use/installer/" target="_blank" rel="noopener noreferrer"><strong>Fabric Loader</strong></a> para Minecraft 26.3.',
    "The latest Plutonium .jar from GitHub releases.": 'El último <strong>.jar</strong> de Plutonium desde <a href="https://github.com/axlwhoo/plutonium-client/releases" target="_blank" rel="noopener noreferrer"><strong>GitHub releases</strong></a>.',
    "2. Steps": "2. Pasos",
    "Run the Fabric installer, choose Minecraft 26.3 and click Install.": "Ejecuta el instalador de Fabric, elige Minecraft 26.3 y pulsa Instalar.",
    "Download the Plutonium .jar.": "Descarga el .jar de Plutonium.",
    "Move the .jar into your mods folder. Create the folder if it doesn’t exist.": "Mueve el .jar a tu carpeta <strong>mods</strong>. Créala si no existe.",
    "Open the Minecraft Launcher, select the Fabric profile and press Play.": "Abre el launcher de Minecraft, elige el perfil de Fabric y pulsa Jugar.",
    "In game, press Right Shift to open the ClickGUI.": "En el juego, pulsa <strong>Shift derecho</strong> para abrir la ClickGUI.",
    "3. Where is the mods folder?": "3. ¿Dónde está la carpeta mods?",
    "3. Mods folder": "3. Carpeta mods",
    "Windows: press Win + R and enter %appdata%\\.minecraft\\mods": "<strong>Windows:</strong> pulsa Win + R y escribe %appdata%\\.minecraft\\mods",

    // ClickGUI y módulos
    "163 modules across 7 categories.": "163 módulos en 7 categorías.",
    "No modules match your search.": "Ningún módulo coincide con tu búsqueda.",
    "Search modules": "Buscar módulos",
    "Combat": "Combate",
    "Player": "Jugador",
    "Misc": "Varios",
    "Movement": "Movimiento",
    "Render": "Visual",
    "Helps steer your aim toward targets.": "Ayuda a dirigir tu puntería hacia los objetivos.",
    "Places, charges and detonates respawn anchors near enemies.": "Coloca, carga y detona nexos de reaparición cerca de enemigos.",
    "Attacks nearby targets automatically.": "Ataca automáticamente a objetivos cercanos.",
    "Equips your best armor.": "Te equipa la mejor armadura.",
    "Mines the blocks protecting an enemy’s feet.": "Pica los bloques que protegen los pies del enemigo.",
    "Clicks for you at a set rate.": "Hace clics por ti a un ritmo fijo.",
    "Places and detonates End Crystals.": "Coloca y detona cristales del End.",
    "Disconnects when you are in danger.": "Te desconecta cuando estás en peligro.",
    "Times mace attacks.": "Sincroniza los ataques con la maza.",
    "Throws healing and buff potions when needed.": "Lanza pociones de curación y mejora cuando hace falta.",
    "Traps enemies in blocks.": "Atrapa enemigos con bloques.",
    "Places cobwebs on enemies.": "Coloca telarañas sobre los enemigos.",
    "Places a block inside your own position for protection.": "Coloca un bloque en tu propia posición para protegerte.",
    "Traps enemies that are crawling.": "Atrapa enemigos que van gateando.",
    "Turns your hits into critical hits.": "Convierte tus golpes en críticos.",
    "Fills nearby holes so enemies can’t use them.": "Rellena agujeros cercanos para que el enemigo no los use.",
    "Keeps you sprinting after attacking.": "Mantiene tu carrera después de atacar.",
    "Removes the delay between attacks.": "Elimina la espera entre ataques.",
    "Manages the item in your off hand, such as totems.": "Gestiona el objeto de la mano secundaria, como los tótems.",
    "Surrounds your head and body with blocks.": "Rodea tu cabeza y cuerpo con bloques.",
    "Places a cobweb on yourself.": "Coloca una telaraña sobre ti.",
    "Resets sprint between hits for more knockback.": "Reinicia la carrera entre golpes para dar más retroceso.",
    "Places blocks around your feet.": "Coloca bloques alrededor de tus pies.",
    "Webs nearby players automatically.": "Pone telarañas automáticamente a jugadores cercanos.",
    "Places blocks in mid-air.": "Coloca bloques en el aire.",
    "Blocks unwanted interactions with blocks.": "Bloquea interacciones no deseadas con bloques.",
    "Eats food when you are hungry.": "Come cuando tienes hambre.",
    "Repairs Mending gear with experience bottles.": "Repara objetos con Reparación usando botellas de experiencia.",
    "Switches to the best tool for the block.": "Cambia a la mejor herramienta para el bloque.",
    "Keeps you away from hazards.": "Te mantiene lejos de los peligros.",
    "Uses items faster.": "Usa objetos más rápido.",
    "Refills hotbar stacks from your inventory.": "Rellena la barra rápida desde el inventario.",
    "Adds inventory shortcuts and sorting helpers.": "Añade atajos y ayudas para ordenar el inventario.",
    "Builds Litematica schematics for you.": "Construye esquemas de Litematica por ti.",
    "Binds actions to the middle mouse button.": "Asigna acciones al botón central del ratón.",
    "Prevents ghost blocks.": "Evita bloques fantasma.",
    "Controls how modules rotate your view.": "Controla cómo los módulos giran tu vista.",
    "Places blocks under you as you walk.": "Coloca bloques bajo tus pies al caminar.",
    "Keeps you sneaking.": "Te mantiene agachado.",
    "Mines blocks faster.": "Pica bloques más rápido.",
    "Stores extra items in your crafting slots.": "Guarda objetos extra en las casillas de fabricación.",
    "Announces your actions in chat.": "Anuncia tus acciones en el chat.",
    "Keeps you from being kicked for being idle.": "Evita que te expulsen por inactividad.",
    "Protects against book bans.": "Protege contra el book ban.",
    "Prevents leaving the game by accident.": "Evita salir del juego por accidente.",
    "Hides repeated chat messages.": "Oculta mensajes repetidos del chat.",
    "Detects vanished players.": "Detecta jugadores invisibles.",
    "Accepts requests automatically.": "Acepta solicitudes automáticamente.",
    "Places and mines Ender Chests to farm obsidian.": "Coloca y pica cofres de Ender para farmear obsidiana.",
    "Harvests and replants crops.": "Cosecha y replanta cultivos.",
    "Fishes for you.": "Pesca por ti.",
    "Mounts nearby rideable entities.": "Monta entidades cercanas.",
    "Applies name tags to mobs.": "Pone etiquetas de nombre a los mobs.",
    "Rejoins the server after a disconnect.": "Vuelve a entrar al servidor tras una desconexión.",
    "Respawns you after death.": "Reapareces automáticamente al morir.",
    "Fills in sign text automatically.": "Rellena el texto de los carteles.",
    "Digs tunnels for you.": "Cava túneles por ti.",
    "Builds Withers automatically.": "Construye Withers automáticamente.",
    "Lets you use menus while inside portals.": "Permite usar menús dentro de portales.",
    "Takes items out of chests.": "Saca objetos de los cofres.",
    "Spawns a client-side dummy player for testing.": "Crea un jugador ficticio local para pruebas.",
    "Automates item frame duplication.": "Automatiza la duplicación con marcos de ítems.",
    "Breaks target blocks such as beds automatically.": "Rompe automáticamente bloques objetivo, como camas.",
    "Builds highways automatically.": "Construye autopistas automáticamente.",
    "Warns you when your hole is being mined.": "Avisa cuando están picando tu agujero.",
    "Instantly re-mines a block placed in the same spot.": "Vuelve a picar al instante un bloque puesto en el mismo sitio.",
    "Throws away unwanted items.": "Tira los objetos no deseados.",
    "Limits sounds that cause lag.": "Limita sonidos que causan lag.",
    "Breaks many blocks around you.": "Rompe muchos bloques a tu alrededor.",
    "Mines blocks using packets.": "Pica bloques usando paquetes.",
    "Toggles skin layers repeatedly.": "Activa y desactiva capas de la skin repetidamente.",
    "Sends messages on a timer.": "Envía mensajes cada cierto tiempo.",
    "Changes the game tick speed.": "Cambia la velocidad de ticks del juego.",
    "Lowers FPS when the window is not focused.": "Reduce los FPS cuando la ventana no está activa.",
    "Rerolls villager trades until you get the one you want.": "Renueva intercambios de aldeanos hasta obtener el que quieres.",
    "Cancels the levitation effect.": "Anula el efecto de levitación.",
    "Fires rockets while you glide.": "Lanza cohetes mientras planeas.",
    "Walks forward for you.": "Camina hacia delante por ti.",
    "Navigates the Nether by elytra without the seed.": "Navega el Nether con élitro sin la semilla.",
    "Lets boats fly.": "Permite que los botes vuelen.",
    "Improves elytra flight.": "Mejora el vuelo con élitro.",
    "Controls mounts without a saddle.": "Controla monturas sin silla.",
    "Makes your mount faster.": "Hace tu montura más rápida.",
    "Delays your packets to simulate lag.": "Retrasa tus paquetes para simular lag.",
    "Makes you drop faster.": "Te hace caer más rápido.",
    "Swim faster.": "Nada más rápido.",
    "Lets you fly.": "Te permite volar.",
    "Move while menus are open.": "Muévete con menús abiertos.",
    "Jump higher.": "Salta más alto.",
    "Pulls you into a nearby hole.": "Te lleva a un agujero cercano.",
    "Changes your speed on ice.": "Cambia tu velocidad sobre hielo.",
    "Walk on water and lava.": "Camina sobre agua y lava.",
    "Jump farther.": "Salta más lejos.",
    "Prevents fall damage.": "Evita el daño por caída.",
    "Removes the delay between jumps.": "Elimina la espera entre saltos.",
    "Stops items and blocks from slowing you.": "Evita que objetos y bloques te ralenticen.",
    "Flies using movement packets.": "Vuela usando paquetes de movimiento.",
    "Jumps at the edge of blocks.": "Salta al borde de los bloques.",
    "Stops you from walking off edges.": "Evita que caigas por los bordes.",
    "Move faster.": "Muévete más rápido.",
    "Sprints automatically.": "Corre automáticamente.",
    "Walk up full blocks.": "Sube bloques completos caminando.",
    "Saves game ticks to use in a burst.": "Guarda ticks para usarlos de golpe.",
    "Travel using Riptide tridents.": "Viaja con tridentes de Propulsión acuática.",
    "Reduces knockback.": "Reduce el retroceso.",
    "Improves the chat window.": "Mejora la ventana del chat.",
    "Highlights the block you are looking at.": "Resalta el bloque que estás mirando.",
    "Draws the path you have taken.": "Dibuja el camino recorrido.",
    "Shows entities through walls.": "Muestra entidades a través de las paredes.",
    "Customizes your crosshair.": "Personaliza la mira.",
    "Changes the look of the enchantment glint.": "Cambia el brillo de los encantamientos.",
    "Highlights players, mobs and items.": "Resalta jugadores, mobs y objetos.",
    "Expands the player list.": "Amplía la lista de jugadores.",
    "Changes your field of view.": "Cambia tu campo de visión.",
    "Moves the camera away from your body.": "Separa la cámara de tu cuerpo.",
    "Look around without turning your character.": "Mira alrededor sin girar el personaje.",
    "Lights up dark areas.": "Ilumina las zonas oscuras.",
    "Shows a marker when you land a hit.": "Muestra un marcador al acertar un golpe.",
    "Highlights safe holes.": "Resalta agujeros seguros.",
    "Marks where players logged out.": "Marca dónde se desconectaron los jugadores.",
    "Shows detailed name tags.": "Muestra etiquetas de nombre detalladas.",
    "Hides distracting visual effects.": "Oculta efectos visuales molestos.",
    "Stops the server from turning your view.": "Impide que el servidor gire tu vista.",
    "Highlights the blocks you choose.": "Resalta los bloques que elijas.",
    "Applies shader effects to entities.": "Aplica shaders a las entidades.",
    "Previews shulker box contents.": "Previsualiza el contenido de las shulkers.",
    "Draws player skeletons.": "Dibuja el esqueleto de los jugadores.",
    "Changes the sky.": "Cambia el cielo.",
    "Makes the shield take up less screen.": "Hace que el escudo ocupe menos pantalla.",
    "Shows when players pop totems.": "Muestra cuando un jugador gasta un tótem.",
    "Draws lines toward entities.": "Dibuja líneas hacia las entidades.",
    "Predicts where projectiles will land.": "Predice dónde caerán los proyectiles.",
    "Highlights tunnels.": "Resalta túneles.",
    "Lets the third person camera pass through blocks.": "Permite que la cámara en tercera persona atraviese bloques.",
    "Adjusts how your hands and items look.": "Ajusta cómo se ven tus manos y objetos.",
    "See through walls.": "Mira a través de las paredes.",
    "Saves and shows locations.": "Guarda y muestra ubicaciones.",
    "Shows ores through blocks.": "Muestra minerales a través de los bloques.",
    "Zooms your view.": "Acerca la vista.",
    "Slows hunger loss.": "Reduce la pérdida de hambre.",
    "Controls chorus fruit teleports.": "Controla el teletransporte de la fruta coral.",
    "Teleports where you click.": "Te teletransporta donde haces clic.",
    "Allows colored text on signs.": "Permite texto de colores en carteles.",
    "Makes firework boosts last longer.": "Alarga el impulso de los cohetes.",
    "Boosts projectile velocity.": "Aumenta la velocidad de los proyectiles.",
    "Interacts with blocks through walls.": "Interactúa con bloques a través de paredes.",
    "Use items while mining or attacking.": "Usa objetos mientras picas o atacas.",
    "Highlights newly generated chunks.": "Resalta chunks recién generados.",
    "Hides your mining animation.": "Oculta la animación de picar.",
    "Hides your arm swing.": "Oculta el movimiento del brazo.",
    "Cancels selected packets.": "Cancela los paquetes seleccionados.",
    "Lets you move through blocks.": "Te permite atravesar bloques.",
    "Fakes a higher ping.": "Finge un ping más alto.",
    "Keeps you invulnerable after using a portal.": "Te mantiene invulnerable tras usar un portal.",
    "Extends your interaction range.": "Amplía tu alcance de interacción.",
    "Changes how your arm swings.": "Cambia la animación del brazo.",
    "Settings for the built-in pathfinder.": "Ajustes del buscador de rutas integrado.",
    "Shows custom capes.": "Muestra capas personalizadas.",
    "Settings for client chat messages.": "Ajustes de los mensajes del cliente.",
    "Customizes the module menu.": "Personaliza el menú de módulos.",
    "Saves and imports your setups.": "Guarda e importa tus configuraciones.",
    "Changes the client font.": "Cambia la fuente del cliente.",
    "Configures on-screen information.": "Configura la información en pantalla.",

    // Changelog y Development
    "Release history of Plutonium Client.": "Historial de versiones de Plutonium Client.",
    "Client Changelog": "Cambios del cliente",
    "Preview entry: improved BaritoneElytraFly pathing over uneven Nether terrain.": "Entrada de prueba: mejor ruta de BaritoneElytraFly en terreno irregular del Nether.",
    "Preview entry: fixed minor ClickGUI search focus flicker.": "Entrada de prueba: corregido un parpadeo del buscador de la ClickGUI.",
    "Preview entry: added custom color presets for Storage ESP.": "Entrada de prueba: añadidos colores predefinidos para Storage ESP.",
    "Preview entry: refined keybind capture when pressing Escape.": "Entrada de prueba: mejorada la captura de teclas al pulsar Escape.",
    "Preview entry: faster config profile import without keybinds.": "Entrada de prueba: importación de perfiles más rápida sin atajos.",
    "Preview entry: updated FrameDuper retry timing.": "Entrada de prueba: ajustados los reintentos de FrameDuper.",
    "Initial release for Minecraft Java Edition 26.3 (Fabric Loader).": "Lanzamiento inicial para Minecraft Java Edition 26.3 (Fabric Loader).",
    "Added ClickGUI across 7 categories with search, keybinds, and reset controls.": "Añadida la ClickGUI con 7 categorías, buscador, atajos y botón de restablecer.",
    "Included ESP, BaritoneElytraFly, FrameDuper, AutoCrystal, Config profiles, and proxy support.": "Incluye ESP, BaritoneElytraFly, FrameDuper, AutoCrystal, perfiles de Config y soporte de proxies.",
    "Development notes, third-party credits, and inspirations.": "Notas de desarrollo, créditos de terceros e inspiraciones.",
    "1. Overview": "1. Resumen",
    "“Plutonium” is a Fabric-based utility client built for anarchy servers, designed around modular toggles, profile and config management, proxy routing, and a customizable ClickGUI for Minecraft Java Edition 26.3.": "<strong>“Plutonium”</strong> es un cliente de utilidades basado en Fabric para servidores anárquicos, con módulos activables, gestión de perfiles y configs, proxies y una ClickGUI personalizable para Minecraft Java Edition 26.3.",
    "Development focuses on keeping day-to-day setup practical—clean category layouts, quick module search, keybind capture, and straightforward installation.": "El desarrollo busca que el uso diario sea práctico: categorías claras, búsqueda rápida de módulos, captura de teclas e instalación sencilla.",
    "2. Credits & Third-Party Notice": "2. Créditos y aviso de terceros",
    "2. Credits & Notice": "2. Créditos y aviso",
    "Not everything inside Plutonium was written from scratch. Parts of the client rely on open-source projects, libraries, modules, and addons developed by other contributors:": "No todo en Plutonium se escribió desde cero. Algunas partes usan proyectos, librerías, módulos y addons de código abierto de otros colaboradores:",
    "FlexCoral, seasnail8169, and Cloudburst — Meteor Villager Roller addon.": "<strong>FlexCoral, seasnail8169 y Cloudburst</strong> — addon Meteor Villager Roller.",
    "Avanatiker and beanbag44 — Certain client modules, including HighwayBuilder and Scaffold.": "<strong>Avanatiker y beanbag44</strong> — algunos módulos, como HighwayBuilder y Scaffold.",
    "VidTu and The-Fireplace — In-Game Account Switcher.": "<strong>VidTu y The-Fireplace</strong> — In-Game Account Switcher.",
    "3. Inspirations": "3. Inspiraciones",
    "The module settings windows take inspiration from Meteor Client. Instead of opening options inside the same ClickGUI column, it uses a separate window, which makes settings easier to read and change.": "Las ventanas de ajustes se inspiran en <strong>Meteor Client</strong>. En lugar de abrir las opciones en la misma columna de la ClickGUI, usa una ventana aparte, más fácil de leer y modificar.",
    "The HUD also started with ideas from Meteor Client because its layout is simple and easy for new players to understand. For the ClickGUI itself, the main inspiration was Mio Client, especially for its compact look and layout.": "El HUD también partió de ideas de <strong>Meteor Client</strong> porque su diseño es sencillo para jugadores nuevos. Para la ClickGUI, la inspiración principal fue <strong>Mio Client</strong>, sobre todo por su diseño compacto.",

    // Starscript docs
    "Put live game information into your HUD text.": "Muestra información del juego en vivo en el texto de tu HUD.",
    "1. What is Starscript?": "1. ¿Qué es Starscript?",
    "Starscript is a small template language that puts live game information into text, such as your HUD. You write normal text, and everything inside { } is calculated and replaced with its current value.": "Starscript es un pequeño lenguaje de plantillas que pone información del juego en vivo dentro de un texto, como tu HUD. Escribes texto normal y todo lo que va entre <code>{ }</code> se calcula y se sustituye por su valor actual.",
    "Plutonium uses its own engine, based on the idea of Starscript by MeteorDevelopment. Not every feature of the original is available.": 'Plutonium usa su propio motor, basado en la idea de <a href="https://github.com/MeteorDevelopment/starscript" target="_blank" rel="noopener noreferrer"><strong>Starscript de MeteorDevelopment</strong></a>. No incluye todas las funciones del original.',
    "2. How it works": "2. Cómo funciona",
    "The engine reads your text from left to right.": "El motor lee tu texto de izquierda a derecha.",
    "Text outside braces is kept as written.": "El texto fuera de las llaves se deja tal cual.",
    "Each {expression} is evaluated and replaced with the result.": "Cada <code>{expresión}</code> se evalúa y se sustituye por el resultado.",
    "Color codes such as &a are applied to the final text.": "Los códigos de color como <code>&amp;a</code> se aplican al texto final.",
    "Result, for example: FPS: 144 | Ping: 32 ms": "Resultado, por ejemplo: <code>FPS: 144 | Ping: 32 ms</code>",
    "3. Basic usage": "3. Uso básico",
    "Write a template in a HUD text element. Use \\n for a new line, a dot to read a property and quotes for text inside braces.": "Escribe una plantilla en un elemento de texto del HUD. Usa <code>\\n</code> para una línea nueva, un punto para leer una propiedad y comillas para texto dentro de las llaves.",
    "4. Values": "4. Valores",
    "Frames per second": "Fotogramas por segundo",
    "Latency in milliseconds": "Latencia en milisegundos",
    "Real time (HH:mm)": "Hora real (HH:mm)",
    "Real time with seconds": "Hora real con segundos",
    "Today’s date (dd. MM. yyyy)": "Fecha de hoy (dd. MM. yyyy)",
    "Server ticks per second": "Ticks del servidor por segundo",
    "Horizontal speed in blocks per second": "Velocidad horizontal en bloques por segundo",
    "Your health": "Tu vida",
    "Your food level": "Tu nivel de comida",
    "Current biome": "Bioma actual",
    "Overworld, Nether or End": "Overworld, Nether o End",
    "Facing with axis, e.g. North Z-": "Orientación con eje, p. ej. North Z-",
    "Facing, e.g. North": "Orientación, p. ej. North",
    "Camera angles": "Ángulos de la cámara",
    "Current game mode": "Modo de juego actual",
    "Clear, Rain or Thunder": "Clear, Rain o Thunder",
    "Client and Minecraft versions": "Versiones del cliente y de Minecraft",
    "The number π": "El número π",
    "Totems in your inventory": "Tótems en tu inventario",
    "End Crystals in your inventory": "Cristales del End en tu inventario",
    "Your username": "Tu nombre de usuario",
    "Health and absorption": "Vida y absorción",
    "Food level": "Nivel de comida",
    "Coordinates; also player.pos.x, .y, .z": "Coordenadas; también player.pos.x, .y, .z",
    "Matching Nether or Overworld coordinates": "Coordenadas equivalentes en Nether u Overworld",
    "The dimension those coordinates belong to": "La dimensión de esas coordenadas",
    "Single coordinates": "Coordenadas sueltas",
    "Held item: .name, .count, .durability, .max_durability": "Objeto en la mano: .name, .count, .durability, .max_durability",
    "Main hand item, or off hand if empty": "Objeto principal, o el secundario si está vacía",
    "Progress of the block you are breaking": "Progreso del bloque que estás picando",
    "Level; also .level, .progress, .total": "Nivel; también .level, .progress, .total",
    "server, world and client": "servidor, mundo y cliente",
    "Server address, or Singleplayer": "Dirección del servidor, o Singleplayer",
    "Players online": "Jugadores conectados",
    "World difficulty": "Dificultad del mundo",
    "In-game time": "Hora del juego",
    "Current weather": "Clima actual",
    "Client name": "Nombre del cliente",
    "Client version": "Versión del cliente",
    "Total modules": "Total de módulos",
    "Enabled modules": "Módulos activados",
    "True while Baritone is following a path": "Verdadero mientras Baritone sigue una ruta",
    "Distance to the goal in blocks; an estimated cost for some goal types": "Distancia al objetivo en bloques; un coste estimado en algunos tipos",
    "The Baritone process in control": "El proceso de Baritone que tiene el control",
    "camera and crosshair": "cámara y mira",
    "Camera coordinates (useful with Freecam)": "Coordenadas de la cámara (útil con Freecam)",
    "Camera angles and facing": "Ángulos y orientación de la cámara",
    "block, entity or miss": "block, entity o miss",
    "Name of what you look at": "Nombre de lo que miras",
    "Its coordinates": "Sus coordenadas",
    "Health, for living entities": "Vida, en entidades vivas",
    "5. Functions": "5. Funciones",
    "Math": "Matemáticas",
    "Rounds; decimals is optional": "Redondea; los decimales son opcionales",
    "Rounds down or up": "Redondea hacia abajo o arriba",
    "Absolute value and square root": "Valor absoluto y raíz cuadrada",
    "Random number from 0 up to 1, or up to max": "Número aleatorio de 0 a 1, o hasta max",
    "Power": "Potencia",
    "Smaller or larger value": "El menor o el mayor valor",
    "Keeps x inside a range": "Mantiene x dentro de un rango",
    "Text": "Texto",
    "Turns a value into text": "Convierte un valor en texto",
    "Rounds and returns text": "Redondea y devuelve texto",
    "Adds spaces before the text; a negative width adds them after": "Añade espacios antes del texto; con ancho negativo, después",
    "Changes the case": "Cambia mayúsculas o minúsculas",
    "Number of characters": "Número de caracteres",
    "True if part is inside text (case-sensitive)": "Verdadero si part está en el texto (distingue mayúsculas)",
    "Replaces text": "Reemplaza texto",
    "Game and modules": "Juego y módulos",
    "True if the module is on": "Verdadero si el módulo está activado",
    "Reads enabled, or HUD settings: text_scale, hide_in_menus, border, snapping_range, bind": "Lee enabled o ajustes del HUD: text_scale, hide_in_menus, border, snapping_range, bind",
    'Counts matching items; "sword" counts every sword': 'Cuenta objetos que coincidan; "sword" cuenta todas las espadas',
    "Item in an inventory slot (0 to 8 is the hotbar)": "Objeto de una casilla (0 a 8 es la barra rápida)",
    "True if you have the effect": "Verdadero si tienes el efecto",
    "Also .duration, in ticks (20 per second)": "También .duration, en ticks (20 por segundo)",
    "Types: custom, mined, crafted, used, broken, picked_up, dropped, killed, killed_by": "Tipos: custom, mined, crafted, used, broken, picked_up, dropped, killed, killed_by",
    "Extra info the module shows next to its name; empty if none": "Información extra junto al nombre del módulo; vacío si no hay",
    "6. Operators and conditions": "6. Operadores y condiciones",
    "Math; + also joins text. Dividing by 0 gives 0": "Cálculos; + también une texto. Dividir entre 0 da 0",
    "Comparisons": "Comparaciones",
    "And, or, not (you can also write and, or)": "Y, o, no (también puedes escribir and, or)",
    "Shows a if true, otherwise b": "Muestra a si es verdadero; si no, b",
    "7. Colors": "7. Colores",
    "Add & followed by a Minecraft code.": "Añade <code>&amp;</code> seguido de un código de Minecraft.",
    "Colors (&c red, &a green, &e yellow, &f white, &d pink)": "Colores (&c rojo, &a verde, &e amarillo, &f blanco, &d rosa)",
    "Bold, italic, underline, strikethrough": "Negrita, cursiva, subrayado, tachado",
    "Obfuscated": "Ofuscado",
    "8. Troubleshooting": "8. Solución de problemas",
    "[Err: …] explains what failed, such as an unknown variable or function.": "<code>[Err: …]</code> explica qué falló, como una variable o función desconocida.",
    "Math needs numbers: text or missing values cause an error.": "Los cálculos necesitan números: un texto o un valor ausente da error.",
    "If nothing appears, the property may not exist.": "Si no aparece nada, puede que la propiedad no exista.",
    "Close every { with a }. Write \\{ to show a literal brace.": "Cierra cada <code>{</code> con <code>}</code>. Escribe <code>\\{</code> para mostrar una llave literal.",

    // Instalación corta y fechas
    "Install Fabric Loader for Minecraft 26.3.": "Instala Fabric Loader para Minecraft 26.3.",
    "Drop the Plutonium .jar into your mods folder.": "Pon el .jar de Plutonium en tu carpeta mods.",
    "Start the game. Press Right Shift to open the ClickGUI.": "Inicia el juego. Pulsa Shift derecho para abrir la ClickGUI.",
    "Works with Minecraft Java Edition 26.3.": "Funciona con Minecraft Java Edition 26.3.",
    "December 24, 2026": "24 de diciembre de 2026",
    "December 25, 2026": "25 de diciembre de 2026",
    "December 26, 2026": "26 de diciembre de 2026",
    "December 27, 2026": "27 de diciembre de 2026"
  };

  // 2. Patrones dinámicos (en ambos sentidos para restaurar limpio)
  const DYNAMIC_RULES = [
    { en: /^(\d+) activados$/, es: "$1 enabled", toEs: (m) => `${m[1]} activados`, toEn: (m) => `${m[1]} enabled` },
    { en: /^(\d+) enabled$/, es: "$1 activados", toEs: (m) => `${m[1]} activados`, toEn: (m) => `${m[1]} enabled` },
    {
      en: /^(\d+) modules across (\d+) categories\. Click a module to toggle it\.$/,
      es: /^(\d+) módulos en (\d+) categorías\. Haz clic en un módulo para activarlo\.$/,
      toEs: (m) => `${m[1]} módulos en ${m[2]} categorías. Haz clic en un módulo para activarlo.`,
      toEn: (m) => `${m[1]} modules across ${m[2]} categories. Click a module to toggle it.`
    },
    { en: /^Version (.+)$/, es: /^Versión (.+)$/, toEs: (m) => `Versión ${m[1]}`, toEn: (m) => `Version ${m[1]}` }
  ];

  const normalizeSpace = (str) => str.replace(/\s+/g, " ").trim();
  const stripHtml = (html) => {
    const tpl = document.createElement("template");
    tpl.innerHTML = html;
    return normalizeSpace(tpl.content.textContent || "");
  };
  const hasMarkup = (str) => /<[a-z][\s\S]*>/i.test(str);

  // Índice inverso construido una sola vez (español plano -> inglés)
  const reverseEsToEn = new Map();
  for (const [en, es] of Object.entries(PHRASES_ES)) {
    reverseEsToEn.set(stripHtml(es), en);
  }

  // Guardamos el HTML original exacto de cada nodo tocado
  const originalMarkup = new WeakMap();
  const SELECTOR = "h1,h2,h3,p,li,td,a,span,button,summary,time,div.ver";

  function readSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.includes(saved) ? saved : "en";
    } catch {
      return "en";
    }
  }

  let currentLang = readSavedLang();

  function isSkippable(el) {
    if (el.closest(".lang, .gp .pn") || el.matches(".af h3")) return true;
    return Boolean(el.querySelector("div,ul,ol,h3,p,li,span,time,svg,img,table"));
  }

  function translateElement(el, lang) {
    if (isSkippable(el)) return;

    const currentText = normalizeSpace(el.textContent || "");
    if (!currentText) return;

    if (lang === "en") {
      if (originalMarkup.has(el)) {
        el.innerHTML = originalMarkup.get(el);
        return;
      }
      const enFromReverse = reverseEsToEn.get(currentText);
      if (enFromReverse) {
        el.textContent = enFromReverse;
        return;
      }
      for (const rule of DYNAMIC_RULES) {
        const match = currentText.match(rule.es);
        if (match) {
          el.textContent = rule.toEn(match);
          return;
        }
      }
      return;
    }

    // lang === "es"
    const esValue = PHRASES_ES[currentText];
    if (esValue !== undefined) {
      if (!originalMarkup.has(el)) {
        originalMarkup.set(el, el.innerHTML);
      }
      if (hasMarkup(esValue)) {
        el.innerHTML = esValue;
      } else {
        el.textContent = esValue;
      }
      return;
    }

    for (const rule of DYNAMIC_RULES) {
      const match = currentText.match(rule.en);
      if (match) {
        if (!originalMarkup.has(el)) {
          originalMarkup.set(el, el.innerHTML);
        }
        el.textContent = rule.toEs(match);
        return;
      }
    }
  }

  function apply(root = document) {
    document.documentElement.lang = currentLang;
    root.querySelectorAll(SELECTOR).forEach((el) => translateElement(el, currentLang));

    const search = document.getElementById("gq");
    if (search) {
      search.placeholder = currentLang === "es" ? PHRASES_ES["Search modules"] : "Search modules";
    }
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang)) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
    apply();
  }

  document.querySelectorAll(".lang input").forEach((input) => {
    input.checked = input.value === currentLang;
    input.addEventListener("change", () => {
      if (!input.checked) return;
      setLang(input.value);
    });
  });

  // Observador con debounce para módulos renderizados dinámicamente
  let pending = false;
  const observer = new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      apply();
    });
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  window.i18n = {
    get lang() { return currentLang; },
    setLang,
    apply
  };

  apply();
})();