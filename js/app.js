(() => {
  const container = document.getElementById("stars");
  if (!container || container.childElementCount > 0) return;

  const starCount = 12;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "s";
    star.style.left = Math.round(Math.random() * 100) + "%";
    star.style.top = Math.round(Math.random() * 75) + "%";
    star.style.setProperty("--l", (90 + Math.round(Math.random() * 130)) + "px");
    star.style.setProperty("--d", (3.5 + Math.random() * 4.5).toFixed(2) + "s");
    star.style.setProperty("--dl", (Math.random() * 5).toFixed(2) + "s");

    const trail = document.createElement("i");
    star.appendChild(trail);
    container.appendChild(star);
  }
})();

// ============================================================================
// Plutonium Client â€” ConfiguraciÃ³n y lÃ³gica interactiva
// ============================================================================

const CONFIG = {
  version: "1.0",
  minecraftVersion: "26.3",
  downloadUrl: "https://github.com/axlwhoo/plutonium-client/releases", // Enlace directo al archivo o pÃ¡gina de releases
  githubUrl: "",   // Opcional
  discordUrl: "",  // Opcional
  installSteps: [
    "Install Fabric Loader for Minecraft 26.3.",
    "Drop the Plutonium .jar into your mods folder.",
    "Start the game. Press Right Shift to open the ClickGUI."
  ]
};

const FEATURES = [
  ["ESP that sees it all", "Players, mobs, animals and items, each with its own color and render mode."],
  ["World ESP for anarchy", "Breaks, chorus, burrows, crawls, voids and slime chunks, with a mode and color for each."],
  ["Storage ESP", "Pick the blocks you care about and give each one its own color."],
  ["ClickGUI your way", "Change size, style, colors, corners and animations, with a shooting-star background."],
  ["Configs that import cleanly", "Save profiles and import only the categories you want, with or without binds."],
  ["Proxy support", "Route new server connections through HTTP or SOCKS5."],
  ["Account switcher", "Keep Microsoft and offline accounts in one list and switch in a click."],
  ["Your interface, your rules", "Every interface change can be switched off from the Client Interface window."]
];

const MODULES_BY_CATEGORY = {
  Combat: "AimAssist AnchorAura Aura AutoArmor AutoCity AutoClicker AutoCrystal AutoLog AutoMace AutoPot AutoTrap AutoWeb Burrow CrawlTrap Criticals HoleFill KeepSprint NoHitDelay Offhand SelfTrap SelfWeb SprintReset Surround WebAura",
  Player: "AirPlace AntiInteract AutoEat AutoMend AutoTool Avoid FastUse HotbarRefill InventoryTweaks LitematicaPrinter MiddleClick NoGlitchBlocks Rotations Scaffold Sneak Speedmine XCarry",
  Misc: "Announcer AntiAFK AntiBookBan AntiQuit AntiSpam AntiVanish AutoAccept AutoEChestFarm AutoFarm AutoFish AutoMount AutoNametag AutoReconnect AutoRespawn AutoSign AutoTunnel AutoWither BetterPortals ChestStealer FakePlayer FrameDuper Fucker HighwayBuilder HoleBreakAlert InstantRebreak InvCleaner NoSoundLag Nuker PacketMine SkinBlink Spammer Timer UnfocusedFPS VillagerReroller",
  Movement: "AntiLevitation AutoFirework AutoWalk BaritoneElytraFly BoatFly ElytraFly EntityControl EntitySpeed FakeLag FastFall FastSwim Flight GuiMove HighJump HoleSnap IceSpeed Jesus LongJump NoFall NoJumpDelay NoSlow PacketFly Parkour SafeWalk Speed Sprint Step TickShift TridentFly Velocity",
  Render: "BetterChat BlockHighlight BreadCrumbs Chams Crosshair CustomEnchants ESP ExtraTab FOVModifier Freecam Freelook Fullbright Hitmarkers HoleESP LogoutSpots Nametags NoRender NoRotate Search Shader ShulkerPreview Skeleton Skybox SmallShield TotemPops Tracers Trajectories Tunnels ViewClip ViewModel Wallhack Waypoints XRay Zoom",
  Exploit: "AntiHunger ChorusControl ClickTP ColorSigns ExtendedFirework FastProjectile GhostHand MultiTask NewChunks NoMineAnimation NoSwing PacketCanceller Phase PingSpoof PortalGodMode Reach Swing",
  Client: "Baritone Capes Chat ClickGui Configurations Font HUD"
};

const byId = (id) => document.getElementById(id);

// ----------------------------------------------------------------------------
// 1. Renderizado inicial de caracterÃ­sticas, pasos, enlaces y estrellas
// ----------------------------------------------------------------------------
function initLandingContent() {
  byId("fgrid").innerHTML = FEATURES
    .map(([title, desc]) => `<div class="card"><h3>${title}</h3><p>${desc}</p></div>`)
    .join("");

  byId("steps").innerHTML = CONFIG.installSteps
    .map((step) => `<li><span>${step}</span></li>`)
    .join("");

  byId("ver").textContent = `Version ${CONFIG.version} · Minecraft ${CONFIG.minecraftVersion}`;
  byId("req").textContent = `Works with Minecraft Java Edition ${CONFIG.minecraftVersion}.`;

  document.querySelectorAll("[data-dl]").forEach((link) => {
    if (CONFIG.downloadUrl) {
      link.href = CONFIG.downloadUrl;
      link.textContent = "Download";
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.textContent = "Download (coming soon)";
    }
  });

  const socialLinks = [
    ["GitHub", CONFIG.githubUrl],
    ["Discord", CONFIG.discordUrl]
  ].filter(([, url]) => Boolean(url));

  byId("links").innerHTML = socialLinks
    .map(([label, url]) => `<a href="${url}" rel="noopener">${label}</a>`)
    .join("");

  // Generar estrellas fugaces decorativas en el hero
  byId("stars").innerHTML = Array.from({ length: 12 }, () => {
    const duration = 10 + Math.random() * 8;
    const left = Math.random() * 100 + 10;
    const top = Math.random() * 70 - 5;
    const length = 70 + Math.random() * 90;
    const delay = -(Math.random() * duration).toFixed(1);
    return `<div class="s" style="left:${left}%;top:${top}%;--l:${length}px;--d:${duration}s;--dl:${delay}s"><i></i></div>`;
  }).join("");
}

// ----------------------------------------------------------------------------
// 2. Visor de capturas en modal
// ----------------------------------------------------------------------------
function initScreenshotModal() {
  const dialog = byId("dlg");
  const modalImage = byId("big");

  document.querySelectorAll("figure img").forEach((img) => {
    img.addEventListener("click", () => {
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", () => dialog.close());
}

// ----------------------------------------------------------------------------
// 3. Demo interactiva del ClickGUI
// ----------------------------------------------------------------------------
const DEFAULT_ENABLED = ["Aura", "Offhand", "AutoTool", "BetterPortals", "HoleBreakAlert", "ElytraFly", "GuiMove", "NoFall", "NoSlow", "Velocity", "BetterChat", "Crosshair", "ESP", "Nametags", "NoRender", "NoRotate", "ShulkerPreview", "ClickGui", "Font", "HUD" ];

const guiState = {
  enabled: new Set(DEFAULT_ENABLED),
  binds: {},          // { [moduleName]: key }
  openMenus: new Set(), // menÃºs â‹® desplegados
  foldedPanels: new Set(),
  capturingBindFor: null,
  searchQuery: ""
};

// Ordenar mÃ³dulos alfabÃ©ticamente por categorÃ­a
for (const category of Object.keys(MODULES_BY_CATEGORY)) {
  MODULES_BY_CATEGORY[category] = MODULES_BY_CATEGORY[category]
    .split(" ")
    .sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
}

const totalModules = Object.values(MODULES_BY_CATEGORY).flat().length;
const totalCategories = Object.keys(MODULES_BY_CATEGORY).length;
byId("gsub").textContent =
  `${totalModules} modules across ${totalCategories} categories. Click a module to toggle it.`;

function formatKeyLabel(key) {
  return key.length === 1 ? key.toUpperCase() : key.replace("Arrow", "");
}

function renderClickGui() {
  const previousScrollTops = [...document.querySelectorAll(".pl")].map((panel) => panel.scrollTop);
  const query = guiState.searchQuery.trim().toLowerCase();

  const panelsHtml = Object.entries(MODULES_BY_CATEGORY)
    .map(([category, modules]) => {
      const filtered = modules.filter((mod) => mod.toLowerCase().includes(query));
      if (!filtered.length) return "";

      const rowsHtml = filtered
        .map((mod) => {
          const isEnabled = guiState.enabled.has(mod);
          const isMenuOpen = guiState.openMenus.has(mod);
          const bindKey = guiState.binds[mod];
          const bindBadge = bindKey ? `<kbd>${formatKeyLabel(bindKey)}</kbd>` : "";
          const bindButtonLabel =
            guiState.capturingBindFor === mod
              ? "Press a key..."
              : `Bind: ${bindKey ? formatKeyLabel(bindKey) : "None"}`;

          return `
            <div class="m${isEnabled ? " on" : ""}">
              <button class="n" data-m="${mod}" aria-pressed="${isEnabled}">${mod}</button>
              ${bindBadge}
              <button class="d" data-o="${mod}" aria-label="Options for ${mod}" aria-expanded="${isMenuOpen}"></button>
            </div>
            ${isMenuOpen ? `<div class="b"><button data-b="${mod}">${bindButtonLabel}</button></div>` : ""}
          `;
        })
        .join("");

      const isFolded = guiState.foldedPanels.has(category);
      return `
        <div class="pn">
          <button class="ph" data-c="${category}" aria-expanded="${!isFolded}"><span>${category}</span></button>
          ${isFolded ? "" : `<div class="pl">${rowsHtml}</div>`}
        </div>
      `;
    })
    .join("");

  byId("gp").innerHTML = panelsHtml || '<p style="color:#8d8c97">No modules match your search.</p>';

  document.querySelectorAll(".pl").forEach((panel, index) => {
    panel.scrollTop = previousScrollTops[index] || 0;
  });

  byId("gc").textContent = `${guiState.enabled.size} enabled`;
}

function initClickGuiEvents() {
  byId("gp").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const { m: moduleName, o: optionModule, b: bindModule, c: category } = button.dataset;

    if (moduleName) {
      guiState.enabled.has(moduleName) ? guiState.enabled.delete(moduleName) : guiState.enabled.add(moduleName);
    } else if (optionModule) {
      guiState.openMenus.has(optionModule) ? guiState.openMenus.delete(optionModule) : guiState.openMenus.add(optionModule);
    } else if (bindModule) {
      guiState.capturingBindFor = guiState.capturingBindFor === bindModule ? null : bindModule;
    } else if (category) {
      guiState.foldedPanels.has(category) ? guiState.foldedPanels.delete(category) : guiState.foldedPanels.add(category);
    } else {
      return;
    }

    renderClickGui();
  });

  byId("gq").addEventListener("input", (event) => {
    guiState.searchQuery = event.target.value;
    renderClickGui();
  });

  byId("gr").addEventListener("click", () => {
    guiState.enabled = new Set(DEFAULT_ENABLED);
    guiState.binds = {};
    guiState.openMenus.clear();
    guiState.foldedPanels.clear();
    guiState.capturingBindFor = null;
    byId("gq").value = "";
    guiState.searchQuery = "";
    renderClickGui();
  });

  document.addEventListener("keydown", (event) => {
    if (["Shift", "Control", "Alt", "Meta"].includes(event.key)) return;

    // Modo captura de tecla para asignar bind
    if (guiState.capturingBindFor) {
      event.preventDefault();
      for (const existingMod in guiState.binds) {
        if (guiState.binds[existingMod] === event.key) {
          delete guiState.binds[existingMod];
        }
      }
      if (event.key === "Escape") {
        delete guiState.binds[guiState.capturingBindFor];
      } else {
        guiState.binds[guiState.capturingBindFor] = event.key;
      }
      guiState.capturingBindFor = null;
      renderClickGui();
      return;
    }

    // Atajos de teclado fuera de campos de texto
    if (event.target.closest("input, textarea") || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const boundModule = Object.keys(guiState.binds).find((mod) => guiState.binds[mod] === event.key);
    if (boundModule) {
      event.preventDefault();
      guiState.enabled.has(boundModule) ? guiState.enabled.delete(boundModule) : guiState.enabled.add(boundModule);
      renderClickGui();
    }
  });
}

initLandingContent();
initScreenshotModal();
initClickGuiEvents();
renderClickGui();
(() => {
  const deck = document.querySelector("[data-shot-deck]");
  if (!deck) return;

  const stack = deck.querySelector(".shot-stack");
  const shotDirs = ["assets/screenshots/", "assets/sreenshots/"];

  const fallbackShots = [
    { src: "assets/asset-01.jpg", alt: "Main menu view" },
    { src: "assets/asset-02.jpg", alt: "ClickGUI settings" },
    { src: "assets/asset-03.jpg", alt: "ESP settings" }
  ];

  let shots = [];
  let active = 0;
  let wheelLock = 0;

  const loadPngList = async () => {
    for (const dir of shotDirs) {
      try {
        const res = await fetch(dir, { cache: "no-store" });
        if (!res.ok) continue;
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, "text/html");
        const files = [...doc.querySelectorAll("a")]
          .map((a) => decodeURIComponent(a.getAttribute("href") || ""))
          .map((href) => href.split("?")[0].split("/").pop())
          .filter((name) => /\.png$/i.test(name));

        const unique = [...new Set(files)].sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" })
        );

        if (unique.length) {
          return unique.map((file) => ({
            src: dir + encodeURIComponent(file),
            alt: file.replace(/\.png$/i, "").replace(/[-_]+/g, " ")
          }));
        }
      } catch (_) {}
    }
    return fallbackShots;
  };

  const getWrappedOffset = (index, current, total) => {
    let diff = index - current;
    const half = total / 2;
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;
    return diff;
  };

  const render = () => {
    if (!stack || !shots.length) return;
    stack.innerHTML = "";

    shots.forEach((shot, i) => {
      const offset = getWrappedOffset(i, active, shots.length);
      const pos = Math.abs(offset) <= 2 ? String(Math.round(offset)) : "hidden";

      const fig = document.createElement("figure");
      fig.className = "shot-card" + (i === active ? " is-active" : "");
      fig.dataset.pos = pos;

      const img = document.createElement("img");
      img.src = shot.src;
      img.alt = shot.alt;
      img.loading = "lazy";

      fig.appendChild(img);
      fig.addEventListener("click", () => {
        if (i !== active) {
          active = i;
          render();
          return;
        }
        const dlg = document.getElementById("dlg");
        const big = document.getElementById("big");
        if (dlg && big && typeof dlg.showModal === "function") {
          big.src = shot.src;
          big.alt = shot.alt;
          dlg.showModal();
        }
      });

      stack.appendChild(fig);
    });
  };

  const step = (delta) => {
    if (shots.length < 2) return;
    active = (active + delta + shots.length) % shots.length;
    render();
  };

  deck.addEventListener(
    "wheel",
    (e) => {
      if (shots.length < 2) return;
      const primaryDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(primaryDelta) < 8) return;

      const goingNext = primaryDelta > 0;
      const atEdge = !goingNext && active === 0;
      if (atEdge) return;

      e.preventDefault();
      const now = Date.now();
      if (now - wheelLock < 180) return;
      wheelLock = now;
      step(goingNext ? 1 : -1);
    },
    { passive: false }
  );

  loadPngList().then((list) => {
    shots = list;
    active = 0;
    render();
  });
})();






(() => {
  const targets = [...document.querySelectorAll("section.end")];
  if (!targets.length) return;

  targets.forEach((el) => {
    let rafId = 0;
    let nextX = "50%";
    let nextY = "50%";

    const applyCoords = () => {
      el.style.setProperty("--mx", nextX);
      el.style.setProperty("--my", nextY);
      rafId = 0;
    };

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      nextX = `${Math.round(e.clientX - rect.left)}px`;
      nextY = `${Math.round(e.clientY - rect.top)}px`;
      el.style.setProperty("--spot-alpha", "1");
      if (!rafId) rafId = requestAnimationFrame(applyCoords);
    });

    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--spot-alpha", "0");
    });
  });
})();