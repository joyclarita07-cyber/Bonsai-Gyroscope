(() => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");
  const screen = document.getElementById("screen");
  const screenKicker = document.getElementById("screen-kicker");
  const screenTitle = document.getElementById("screen-title");
  const screenCopy = document.getElementById("screen-copy");
  const screenNote = document.getElementById("screen-note");
  const playButton = document.getElementById("play-button");
  const menuSecondaryActions = document.getElementById("menu-secondary-actions");
  const instructionsButton = document.getElementById("instructions-button");
  const menuSoundToggle = document.getElementById("menu-sound-toggle");
  const exitButton = document.getElementById("exit-button");
  const instructionsPanel = document.getElementById("instructions-panel");
  const instructionsBackButton = document.getElementById("instructions-back-button");
  const goodbyeMenuButton = document.getElementById("goodbye-menu-button");
  const pauseIndicator = document.getElementById("pause-indicator");
  const pauseButton = document.getElementById("pause-button");
  const resumeButton = document.getElementById("resume-button");
  const restartButton = document.getElementById("restart-button");
  const scoreDisplay = document.getElementById("score");
  const bestDisplay = document.getElementById("best-score");
  const soundToggle = document.getElementById("sound-toggle");
  const soundLabel = document.getElementById("sound-label");
  const gyroToggle = document.getElementById("gyro-toggle");
  const gyroLabel = document.getElementById("gyro-label");
  const gyroStatus = document.getElementById("gyro-status");
  const interactButton = document.getElementById("interact-button");
  const jumpButton = document.getElementById("jump-button");
  const canopyHud = document.getElementById("canopy-hud");
  const canopyHudLabel = document.getElementById("canopy-hud-label");
  const canopyAngleDisplay = document.getElementById("canopy-angle");
  const canopyFeedback = document.getElementById("canopy-feedback");
  const levelToggleButton = document.getElementById("level-toggle");
  const levelToggleLabel = document.getElementById("level-toggle-label");
  const canvasLevelLabel = document.getElementById("canvas-level-label");
  const switchControlLabel = document.getElementById("switch-control-label");
  const runHud = document.getElementById("run-hud");
  const hudLevel = document.getElementById("hud-level");
  const hudStability = document.getElementById("hud-stability");
  const hudStabilityMeter = document.querySelector(".run-hud-stability .run-hud-meter");
  const hudStabilityFill = document.getElementById("hud-stability-fill");
  const hudPlatformAngle = document.getElementById("hud-platform-angle");
  const hudStabilityFeedback = document.getElementById("hud-stability-feedback");
  const hudSwitches = document.getElementById("hud-switches");
  const hudEmpState = document.getElementById("hud-emp-state");
  const hudObjective = document.getElementById("hud-objective");
  const hudObjectiveMeter = document.querySelector(".run-hud-objective .run-hud-meter");
  const hudObjectiveFill = document.getElementById("hud-objective-fill");
  const stabilizeButton = document.getElementById("stabilize-button");
  const empNotice = document.getElementById("emp-notice");
  const empNoticeTitle = document.getElementById("emp-notice-title");
  const empNoticeMessage = document.getElementById("emp-notice-message");
  const joltNotice = document.getElementById("jolt-notice");
  const canvasWrap = document.querySelector(".canvas-wrap");

  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;
  const FLOOR = 447;
  const GRAVITY = 1550;
  const MAX_PLATFORM_ANGLE = 0.32;
  const JUMP_VELOCITY = -680;
  const LEVEL_CONFIGS = {
    1: {
      number: 1,
      activePlatformCount: 1,
      initialSpawnDelay: 9,
      spawnInterval: 5.2,
      obstacleSpeed: 175,
      initialJoltDelay: 9.5,
      joltInterval: 11,
      joltIntervalVariation: 4,
      joltIntensity: 1.25,
      joltIntensityVariation: 0.45,
      empInitialDelay: 16,
      empInterval: 14,
      empIntervalVariation: 6,
      branchKnotChance: 0.05
    },
    2: {
      number: 2,
      activePlatformCount: 3,
      initialSpawnDelay: 2.4,
      spawnInterval: 1.8,
      obstacleSpeed: 270,
      initialJoltDelay: 5.5,
      joltInterval: 7,
      joltIntervalVariation: 2.5,
      joltIntensity: 2.1,
      joltIntensityVariation: 0.8,
      empInitialDelay: 8,
      empInterval: 8,
      empIntervalVariation: 2,
      branchKnotChance: 0.25
    },
    3: {
      number: 3,
      activePlatformCount: 3,
      initialSpawnDelay: 1.4,
      spawnInterval: 1.35,
      obstacleSpeed: 345,
      initialJoltDelay: 2.6,
      joltInterval: 3.8,
      joltIntervalVariation: 2.2,
      joltIntensity: 3.2,
      joltIntensityVariation: 2,
      chaoticJoltSpread: true,
      empInitialDelay: 4.5,
      empInterval: 5,
      empIntervalVariation: 1.8,
      branchKnotChance: 0.3,
      branchTangleChance: 0.24
    }
  };
  const LEVEL_CONTENT = {
    1: {
      difficulty: "BEGINNER",
      kicker: "LEVEL 01 · YOUR FIRST GROVE",
      title: "Find your<br> <span>groove.</span>",
      copy: "Explore three calm terraces and steady one platform.<br>E powers the gyro · J/L align one ring · K prunes.",
      canvasDescription: "Level 1 game area with three calm floating bonsai terraces, one balancing platform, one gyroscope ring and one switch, gentle hazards, and occasional wind jolts. Move and jump to explore. Press E by the switch to power the ring and stabilize its terrace. Use J and L to align the ring, then press K near the canopy to prune. EMP warnings appear before a pulse temporarily locks the switch. Hold Shift to steady the platform and incoming jolts. Tilt controls are optional."
    },
    2: {
      difficulty: "ADVANCED",
      kicker: "LEVEL 02 · THE WINDING GROVE",
      title: "Balance the<br> <span>branches.</span>",
      copy: "Cross linked terraces, power three gyro nodes and prune the canopy.<br>EMP pulses lock switches · branch knots grow into your path.",
      canvasDescription: "Level 2 game area with three connected floating bonsai terraces, three gyroscope nodes, and three stabilizer switches. Move and jump between terraces. Press E by a switch to power its node and stabilize its platform. Use J and L to align all nodes, then press K near the canopy to prune. Periodic EMP pulses warn before locking the most recently used switch. Overgrowing branch knots and faster hazards block the path. Hold Shift to steady platforms and jolts."
    },
    3: {
      difficulty: "EXPERT",
      kicker: "LEVEL 03 · THE STORM CANOPY",
      title: "Master the<br> <span>storm.</span>",
      copy: "Link three gyro arrays across the floating grove.<br>Chaos jolts, rapid EMP locks, and thorn tangles await.",
      canvasDescription: "Level 3 expert game area with three interconnected gyroscope arrays across floating bonsai terraces. Strong unpredictable jolts, frequent EMP pulses, thorny branch tangles, and fast hazards challenge you. Move and jump between terraces, press E by a switch to power its array, use J and L to align all arrays, and press K near the canopy to prune. Hold Shift to steady platforms and jolts."
    }
  };
  const keys = new Set();
  const SWITCH_LOCATIONS = [285, 570, 835];
  function createSwitches(levelNumber) {
    return SWITCH_LOCATIONS.slice(0, LEVEL_CONFIGS[levelNumber].activePlatformCount)
      .map((x) => ({ x, active: false }));
  }

  function createRingAngles(levelNumber) {
    return Array.from({ length: LEVEL_CONFIGS[levelNumber].activePlatformCount }, () => 1.15);
  }

  function createRingAngularVelocities(levelNumber) {
    return Array.from({ length: LEVEL_CONFIGS[levelNumber].activePlatformCount }, () => 0);
  }

  const GARDEN_LAYOUT = [
    { x: 42, y: 306, width: 248, depth: 51, float: 0.7, treeX: 153, scale: 0.89, wood: false, palette: ["#6e9a58", "#82aa61", "#91b36a"] },
    { x: 355, y: 253, width: 206, depth: 43, float: 1.8, treeX: 454, scale: 0.73, wood: true, palette: ["#76965a", "#8cab64", "#9ab970"] },
    { x: 665, y: 313, width: 263, depth: 49, float: 2.6, treeX: 794, scale: 1, wood: true, palette: ["#658f55", "#7da45e", "#8eb16a"] }
  ];

  const PLATFORM_LINKS = [
    { leftPlatform: 0, rightPlatform: 1, startX: 286, endX: 361 },
    { leftPlatform: 1, rightPlatform: 2, startX: 555, endX: 671 }
  ];

  function createPlatforms() {
    return GARDEN_LAYOUT.map(() => ({ angle: 0, angularVelocity: 0 }));
  }

  const state = {
    mode: "title",
    menuView: "main",
    level: 1,
    unlockedLevel: loadUnlockedLevel(),
    score: 0,
    best: loadBest(),
    elapsed: 0,
    renderTime: 0,
    spawnClock: LEVEL_CONFIGS[1].initialSpawnDelay,
    joltClock: LEVEL_CONFIGS[1].initialJoltDelay,
    joltTimer: 0,
    invulnerable: 0,
    sound: false,
    audio: null,
    audioMaster: null,
    ambientGain: null,
    ambientSources: [],
    ambientNodes: [],
    ambientTimer: null,
    gyroSoundCooldown: 0,
    platformSoundCooldown: 0,
    gyroEnabled: false,
    tilt: 0,
    gammaNeutral: null,
    orientationTimeout: null,
    switches: createSwitches(1),
    selectedRing: null,
    lastUsedSwitch: null,
    empClock: null,
    empWarningTimer: 0,
    empLockTimer: 0,
    empTargetSwitch: null,
    empLockedSwitch: null,
    empShockwaves: [],
    switchMessage: "",
    switchMessageTimer: 0,
    platforms: createPlatforms(),
    touchStabilizing: false,
    ringAngles: createRingAngles(1),
    ringAngularVelocities: createRingAngularVelocities(1),
    gyroMessage: "",
    gyroMessageTimer: 0,
    pruneCooldown: 0,
    canopyFlashTimer: 0,
    prunedTips: 0,
    previousTime: 0,
    player: null,
    obstacles: [],
    dew: [],
    particles: [],
    joltEffects: [],
    scenery: []
  };
  bestDisplay.textContent = formatScore(state.best);

  function getLevelConfig() {
    return LEVEL_CONFIGS[state.level];
  }

  function getDeviceName() {
    return state.level === 1 ? "RING" : state.level === 3 ? "ARRAY" : "NODE";
  }

  function updateLevelSelector() {
    const canSelectAnotherLevel = state.unlockedLevel > 1;
    const nextLevel = state.level < state.unlockedLevel ? state.level + 1 : 1;
    levelToggleButton.disabled = !canSelectAnotherLevel;
    if (canSelectAnotherLevel) {
      levelToggleLabel.textContent = `SELECT LEVEL · 0${state.level} · ${LEVEL_CONTENT[state.level].difficulty}`;
      levelToggleButton.setAttribute("aria-pressed", String(state.level !== 1));
      levelToggleButton.setAttribute(
        "aria-label",
        `Level ${state.level} selected. Switch to Level ${nextLevel}`
      );
    } else {
      levelToggleLabel.textContent = "SELECT LEVEL · LEVEL 02 LOCKED";
      levelToggleButton.setAttribute("aria-pressed", "false");
      levelToggleButton.setAttribute("aria-label", "Level 2 locked. Complete Level 1 to unlock it.");
    }
  }

  function updateLevelIntro() {
    const content = LEVEL_CONTENT[state.level];
    updateLevelSelector();
    screenKicker.textContent = content.kicker;
    screenTitle.innerHTML = content.title;
    screenCopy.innerHTML = content.copy;
    screenNote.textContent = state.unlockedLevel < 3
      ? `LEVEL 0${state.unlockedLevel + 1} LOCKED · COMPLETE LEVEL 0${state.unlockedLevel}`
      : "ALL GROVES UNLOCKED · CYCLE TO REPLAY";
    switchControlLabel.textContent = `POWER ${getDeviceName()}`;
    playButton.innerHTML = state.level === 1
      ? `LET'S PLAY <span aria-hidden="true">↗</span>`
      : `START LEVEL 0${state.level} <span aria-hidden="true">↗</span>`;
    canvasLevelLabel.textContent = `GROVE 0${state.level}`;
    canvas.setAttribute("aria-label", content.canvasDescription);
    screenCopy.hidden = false;
    screenNote.hidden = false;
    syncMenuActions();
  }

  function syncMenuActions() {
    const mainMenu = state.mode === "title" && state.menuView === "main";
    const showingInstructions = state.mode === "title" && state.menuView === "instructions";
    const showingGoodbye = state.mode === "goodbye";
    menuSecondaryActions.hidden = !mainMenu;
    instructionsPanel.hidden = !showingInstructions;
    levelToggleButton.hidden = showingInstructions || showingGoodbye;
    playButton.hidden = showingInstructions || showingGoodbye;
    goodbyeMenuButton.hidden = !showingGoodbye;
    screen.classList.toggle("is-main-menu", mainMenu);
    screen.classList.toggle("is-instructions", showingInstructions);
    canvasWrap.classList.toggle("menu-overlay", state.mode === "title" || showingGoodbye);
  }

  function openInstructions() {
    if (state.mode !== "title") return;
    state.menuView = "instructions";
    screenKicker.textContent = "A GUIDE TO THE GROVE";
    screenTitle.innerHTML = "How to<br> <span>play.</span>";
    screenCopy.hidden = true;
    screenNote.hidden = true;
    syncMenuActions();
    screenTitle.focus();
  }

  function showGoodbye() {
    state.mode = "goodbye";
    state.menuView = "main";
    state.sound = false;
    updateSoundControls();
    stopAmbientMusic();
    pauseButton.disabled = true;
    screenKicker.textContent = "UNTIL NEXT TIME";
    screenTitle.innerHTML = "Thanks for<br> <span>growing.</span>";
    screenCopy.textContent = "Your grove will be here whenever you are ready.";
    screenCopy.hidden = false;
    screenNote.textContent = "YOUR GROVE WILL BE HERE WHEN YOU RETURN";
    screenNote.hidden = false;
    screen.classList.remove("is-hidden");
    syncMenuActions();
    goodbyeMenuButton.focus();
  }

  function returnToMainMenu() {
    state.mode = "title";
    state.menuView = "main";
    pauseButton.disabled = true;
    updateLevelIntro();
    screen.classList.remove("is-hidden");
    syncMenuActions();
    playButton.focus();
  }

  function toggleLevel() {
    if (state.mode === "running" || state.mode === "paused") return;
    if (state.unlockedLevel === 1) return;
    if (state.mode === "levelcomplete") state.mode = "title";
    state.level = state.level < state.unlockedLevel ? state.level + 1 : 1;
    state.switches = createSwitches(state.level);
    state.platforms = createPlatforms();
    state.ringAngles = createRingAngles(state.level);
    state.ringAngularVelocities = createRingAngularVelocities(state.level);
    state.selectedRing = null;
    state.lastUsedSwitch = null;
    state.empClock = null;
    state.empWarningTimer = 0;
    state.empLockTimer = 0;
    state.empTargetSwitch = null;
    state.empLockedSwitch = null;
    state.obstacles = [];
    state.dew = [];
    state.switchMessage = "";
    state.switchMessageTimer = 0;
    state.gyroMessage = "";
    state.gyroMessageTimer = 0;
    state.canopyFlashTimer = 0;
    state.joltEffects = [];
    state.empShockwaves = [];
    state.prunedTips = 0;
    updateLevelIntro();
  }

  updateLevelIntro();

  function loadBest() {
    try {
      return Number(localStorage.getItem("little-grove-best")) || 0;
    } catch (error) {
      console.warn("The best score could not be loaded from browser storage.", error);
      return 0;
    }
  }

  function saveBest() {
    try {
      localStorage.setItem("little-grove-best", String(state.best));
    } catch (error) {
      console.warn("The best score could not be saved to browser storage.", error);
    }
  }

  function loadUnlockedLevel() {
    try {
      const saved = Number(localStorage.getItem("little-grove-unlocked-level"));
      return Number.isInteger(saved) ? Math.max(1, Math.min(3, saved)) : 1;
    } catch (error) {
      console.warn("Unlocked levels could not be loaded from browser storage.", error);
      return 1;
    }
  }

  function saveUnlockedLevel() {
    try {
      localStorage.setItem("little-grove-unlocked-level", String(state.unlockedLevel));
    } catch (error) {
      console.warn("Unlocked levels could not be saved to browser storage.", error);
    }
  }

  function formatScore(value) {
    return String(value).padStart(3, "0");
  }

  function makeScenery() {
    state.scenery = Array.from({ length: 34 }, (_, index) => ({
      x: (index * 137 + 37) % WIDTH,
      y: 35 + ((index * 83) % 310),
      size: 1 + (index % 3) * 0.6,
      phase: index * 1.71
    }));
  }

  function resetGame() {
    const level = getLevelConfig();
    keys.clear();
    state.score = 0;
    state.elapsed = 0;
    state.previousTime = performance.now();
    state.spawnClock = level.initialSpawnDelay;
    state.joltClock = level.initialJoltDelay;
    state.joltTimer = 0;
    state.invulnerable = 0;
    state.gyroSoundCooldown = 0;
    state.platformSoundCooldown = 0;
    state.obstacles = [];
    state.dew = [];
    state.particles = [];
    state.joltEffects = [];
    state.empShockwaves = [];
    joltNotice.hidden = true;
    joltNotice.classList.remove("is-entering");
    canvasWrap.classList.remove("is-jolting");
    state.switches = createSwitches(state.level);
    state.selectedRing = null;
    state.lastUsedSwitch = null;
    state.empClock = null;
    state.empWarningTimer = 0;
    state.empLockTimer = 0;
    state.empTargetSwitch = null;
    state.empLockedSwitch = null;
    empNotice.hidden = true;
    empNotice.classList.remove("is-active", "is-entering");
    state.switchMessage = "";
    state.switchMessageTimer = 0;
    state.platforms = createPlatforms();
    state.touchStabilizing = false;
    state.ringAngles = createRingAngles(state.level);
    state.ringAngularVelocities = createRingAngularVelocities(state.level);
    state.gyroMessage = "";
    state.gyroMessageTimer = 0;
    state.pruneCooldown = 0;
    state.canopyFlashTimer = 0;
    state.prunedTips = 0;
    interactButton.hidden = true;
    state.player = {
      x: 142, y: FLOOR - 52, vy: 0, width: 43, height: 52,
      grounded: true, groundedPlatform: null, facing: 1, moving: false
    };
    scoreDisplay.textContent = formatScore(0);
    state.mode = "running";
    screen.classList.add("is-hidden");
    syncMenuActions();
    pauseIndicator.hidden = true;
    pauseButton.disabled = false;
    playButton.blur();
    restartButton.blur();
    playTone(520, 0.07);
  }

  function showGameOver() {
    state.mode = "gameover";
    pauseButton.disabled = true;
    empNotice.hidden = true;
    joltNotice.hidden = true;
    canvasWrap.classList.remove("is-jolting");
    screenKicker.textContent = "LEVEL FAILED";
    screenTitle.innerHTML = `Grove<br><span>resting.</span>`;
    screenCopy.innerHTML = `You hit an obstacle and gathered <strong>${formatScore(state.score)}</strong> dew drops.`;
    screenNote.textContent = "RESTART THIS LEVEL TO TRY AGAIN";
    playButton.innerHTML = `RETRY LEVEL 0${state.level} <span aria-hidden="true">↗</span>`;
    screen.classList.remove("is-hidden");
    syncMenuActions();
    pauseIndicator.hidden = true;
    playButton.focus();
    if (state.score > state.best) {
      state.best = state.score;
      bestDisplay.textContent = formatScore(state.best);
      saveBest();
    }
    playTone(190, 0.18);
  }

  function completeLevel() {
    const nextLevel = Math.min(3, state.level + 1);
    state.mode = "levelcomplete";
    pauseButton.disabled = true;
    state.unlockedLevel = Math.max(state.unlockedLevel, nextLevel);
    saveUnlockedLevel();
    empNotice.hidden = true;
    joltNotice.hidden = true;
    canvasWrap.classList.remove("is-jolting");
    updateLevelSelector();
    screenKicker.textContent = state.level < 3
      ? `LEVEL 0${state.level} COMPLETE · NEW GROVE UNLOCKED`
      : "ALL THREE GROVES COMPLETE";
    screenTitle.innerHTML = state.level < 3
      ? "Grove<br><span>restored.</span>"
      : "You mastered<br><span>the grove.</span>";
    screenCopy.innerHTML = state.level < 3
      ? `All three canopy tips are pruned.<br>LEVEL 0${nextLevel} is now unlocked!`
      : "All three canopy tips are pruned.<br>Every level is unlocked for another run.";
    screenNote.textContent = state.level < 3
      ? `CONTINUE TO LEVEL 0${nextLevel} WHEN YOU'RE READY`
      : "ALL LEVELS COMPLETE · KEEP GROWING";
    playButton.innerHTML = state.level < 3
      ? `CONTINUE TO LEVEL 0${nextLevel} <span aria-hidden="true">↗</span>`
      : `REPLAY LEVEL 03 <span aria-hidden="true">↗</span>`;
    screen.classList.remove("is-hidden");
    syncMenuActions();
    pauseIndicator.hidden = true;
    playButton.focus();
    if (state.score > state.best) {
      state.best = state.score;
      bestDisplay.textContent = formatScore(state.best);
      saveBest();
    }
    playTone(980, 0.2);
  }

  function startSelectedLevel() {
    if (state.mode === "levelcomplete" && state.level < state.unlockedLevel) {
      state.level += 1;
      updateLevelIntro();
    }
    resetGame();
  }

  function togglePause() {
    if (state.mode === "running") {
      state.mode = "paused";
      pauseIndicator.hidden = false;
      keys.clear();
      state.touchStabilizing = false;
      resumeButton.focus();
    } else if (state.mode === "paused") {
      state.mode = "running";
      resumeButton.blur();
      pauseIndicator.hidden = true;
      state.previousTime = performance.now();
    }
  }

  function setGyroscopeState(enabled, label, message) {
    state.gyroEnabled = enabled;
    gyroLabel.textContent = label;
    gyroToggle.setAttribute("aria-pressed", String(enabled));
    gyroToggle.setAttribute("aria-label", message);
    gyroStatus.textContent = message;
  }

  function handleDeviceOrientation(event) {
    if (typeof event.gamma !== "number") {
      state.tilt = 0;
      return;
    }
    if (state.gammaNeutral === null) state.gammaNeutral = event.gamma;
    if (state.gammaNeutral !== null && state.orientationTimeout !== null) {
      window.clearTimeout(state.orientationTimeout);
      state.orientationTimeout = null;
    }
    const difference = event.gamma - state.gammaNeutral;
    const deadZone = 3;
    const adjusted = Math.sign(difference) * Math.max(0, Math.abs(difference) - deadZone);
    state.tilt = Math.max(-1, Math.min(1, adjusted / 20));
  }

  async function toggleGyroscope() {
    if (state.gyroEnabled) {
      window.removeEventListener("deviceorientation", handleDeviceOrientation);
      if (state.orientationTimeout !== null) window.clearTimeout(state.orientationTimeout);
      state.orientationTimeout = null;
      state.tilt = 0;
      state.gammaNeutral = null;
      setGyroscopeState(false, "TILT OFF", "Gyroscope movement disabled. Use the arrow keys or A and D.");
      return;
    }

    const orientationApi = window.DeviceOrientationEvent;
    if (typeof orientationApi === "undefined") {
      setGyroscopeState(false, "NO GYRO", "Gyroscope movement is not available in this browser.");
      return;
    }

    try {
      if (typeof orientationApi.requestPermission === "function") {
        const permission = await orientationApi.requestPermission();
        if (permission !== "granted") {
          setGyroscopeState(false, "TILT DENIED", "Gyroscope permission was not granted.");
          return;
        }
      }
      state.gammaNeutral = null;
      state.tilt = 0;
      window.addEventListener("deviceorientation", handleDeviceOrientation);
      setGyroscopeState(true, "TILT ON", "Gyroscope movement enabled. Tilt left or right to move.");
      state.orientationTimeout = window.setTimeout(() => {
        if (state.gyroEnabled && state.gammaNeutral === null) {
          window.removeEventListener("deviceorientation", handleDeviceOrientation);
          state.tilt = 0;
          state.orientationTimeout = null;
          setGyroscopeState(false, "NO GYRO", "No gyroscope data detected. Keyboard controls remain available.");
        }
      }, 2000);
    } catch (error) {
      console.warn("Gyroscope movement could not be enabled.", error);
      setGyroscopeState(false, "TILT ERROR", "Gyroscope movement could not be enabled. Check device permissions.");
    }
  }

  function findNearbySwitch() {
    if (!state.player || !state.player.grounded) return null;
    const playerBox = getPlayerHitbox();
    return state.switches.find((gardenSwitch) => overlaps(playerBox, {
      x: gardenSwitch.x - 22,
      y: FLOOR - 48,
      width: 44,
      height: 43
    })) || null;
  }

  function interactWithSwitch() {
    const gardenSwitch = findNearbySwitch();
    if (!gardenSwitch) return;
    const switchIndex = state.switches.indexOf(gardenSwitch);
    const deviceName = getDeviceName();
    if (state.empLockedSwitch === switchIndex && state.empLockTimer > 0) {
      state.switchMessage = `${deviceName} ${switchIndex + 1} EMP LOCKED`;
      state.switchMessageTimer = 0.8;
      return;
    }

    gardenSwitch.active = !gardenSwitch.active;
    state.lastUsedSwitch = switchIndex;
    if (state.empClock === null && state.empWarningTimer <= 0 && state.empLockTimer <= 0) {
      state.empClock = getLevelConfig().empInitialDelay;
    }
    if (state.empWarningTimer > 0) state.empTargetSwitch = switchIndex;
    if (gardenSwitch.active) {
      state.selectedRing = switchIndex;
    } else if (state.selectedRing === switchIndex) {
      const fallbackRing = state.switches.findIndex((candidate) => candidate.active);
      state.selectedRing = fallbackRing < 0 ? null : fallbackRing;
    }
    state.gyroMessage = "";
    state.gyroMessageTimer = 0;
    const switchGarden = GARDEN_LAYOUT[switchIndex];
    const switchLeverage = Math.sign(gardenSwitch.x - (switchGarden.x + switchGarden.width / 2));
    state.platforms[switchIndex].angularVelocity += switchLeverage * (gardenSwitch.active ? 0.9 : -0.55);
    if (gardenSwitch.active) {
      state.score += 1;
      scoreDisplay.textContent = formatScore(state.score);
      addParticle(gardenSwitch.x, FLOOR - 19, "#d5f39d", 14, 105);
      playSwitchSound(true);
      state.switchMessage = `${deviceName} ${switchIndex + 1} ON · PLATFORM STEADY`;
    } else {
      playSwitchSound(false);
      state.switchMessage = `${deviceName} ${switchIndex + 1} OFF`;
    }
    state.switchMessageTimer = 1.6;
  }

  function jump() {
    if (state.mode !== "running" || !state.player.grounded) return;
    state.player.vy = JUMP_VELOCITY;
    state.player.grounded = false;
    state.player.groundedPlatform = null;
    addParticle(state.player.x + state.player.width / 2, FLOOR - 5, "#c6e6a1", 5, 65);
    playTone(430, 0.06);
  }

  function ringAligned(angle) {
    return Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle))) < 0.14;
  }

  function canopyAligned() {
    return state.ringAngles.every(ringAligned);
  }

  function pruneCanopy() {
    if (state.pruneCooldown > 0) return;
    if (!playerTouchesCanopy()) {
      state.gyroMessage = "MOVE CLOSER TO THE CANOPY";
      state.gyroMessageTimer = 1.2;
      state.pruneCooldown = 0.35;
      return;
    }
    if (!canopyAligned()) {
      state.gyroMessage = "ALIGN THE GREEN MARKER";
      state.gyroMessageTimer = 1.2;
      state.pruneCooldown = 0.35;
      playTone(230, 0.07);
      return;
    }
    if (state.prunedTips >= 3) {
      state.gyroMessage = "CANOPY NEATLY TRIMMED";
      state.gyroMessageTimer = 1.2;
      return;
    }

    state.prunedTips += 1;
    state.score += 2;
    const canopyPlatform = state.level === 1 ? 0 : 1;
    state.platforms[canopyPlatform].angularVelocity += state.level === 1 ? 0.2 : 0.45;
    scoreDisplay.textContent = formatScore(state.score);
    state.gyroMessage = "CANOPY PRUNED  +2";
    state.gyroMessageTimer = 1.5;
    state.pruneCooldown = 1;
    state.canopyFlashTimer = 0.7;
    addParticle(454, 188, "#d5f39d", 18, 110);
    playTone(850, 0.12);
    if (state.prunedTips === 3) completeLevel();
  }

  function updateCanopyHud() {
    const active = state.mode === "running" || state.mode === "paused";
    canopyHud.hidden = !active;
    if (!active) return;

    const selectedRing = state.selectedRing;
    canopyHudLabel.textContent = selectedRing === null
      ? state.level === 1 ? "CANOPY GYRO · OFF" : state.level === 3 ? "GYRO ARRAYS · OFF" : "GYRO NODES · OFF"
      : state.level === 1
        ? `CANOPY GYRO · RING ${selectedRing + 1}`
        : state.level === 3
          ? `GYRO ARRAY ${selectedRing + 1} OF ${state.ringAngles.length}`
          : `GYRO NODE ${selectedRing + 1} OF ${state.ringAngles.length}`;
    const angle = selectedRing === null ? null : state.ringAngles[selectedRing];
    const degrees = angle === null
      ? null
      : ringAligned(angle) ? 0 : Math.round((angle * 180 / Math.PI) % 360 + 360) % 360;
    const angleText = degrees === null ? "---°" : `${String(degrees).padStart(3, "0")}°`;
    if (canopyAngleDisplay.textContent !== angleText) canopyAngleDisplay.textContent = angleText;
    let feedback;
    if (state.gyroMessageTimer > 0) {
      feedback = state.gyroMessage;
    } else if (selectedRing === null) {
      feedback = state.level === 1
        ? "E AT THE SWITCH TO POWER THE RING"
        : state.level === 3 ? "E AT A SWITCH TO POWER AN ARRAY" : "E AT A SWITCH TO POWER A NODE";
    } else if (canopyAligned()) {
      feedback = playerTouchesCanopy()
        ? state.level === 1
          ? "RING ALIGNED · PRESS K"
          : state.level === 3 ? "ALL ARRAYS ALIGNED · PRESS K" : "ALL NODES ALIGNED · PRESS K"
        : "JUMP TO CANOPY · PRESS K";
    } else {
      feedback = `${getDeviceName()} ${selectedRing + 1} POWERED · J/L ROTATE`;
    }
    if (canopyFeedback.textContent !== feedback) canopyFeedback.textContent = feedback;
  }

  function nearestPlatformIndex(worldX) {
    let nearestIndex = 0;
    let nearestDistance = Infinity;
    GARDEN_LAYOUT.forEach((garden, index) => {
      const distance = Math.abs(worldX - (garden.x + garden.width / 2));
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });
    return nearestIndex;
  }

  function getPlayerHitbox() {
    const player = state.player;
    return {
      x: player.x + 5,
      y: player.y + 4,
      width: player.width - 10,
      height: player.height - 4
    };
  }

  function getCanopyHitbox() {
    const garden = GARDEN_LAYOUT[1];
    const bob = Math.sin(state.renderTime * 0.7 + garden.float) * 2.5;
    const centerY = garden.y + bob - 66;
    return { x: garden.treeX - 68, y: centerY - 44, width: 136, height: 88 };
  }

  function playerTouchesCanopy() {
    return state.player !== null && overlaps(getPlayerHitbox(), getCanopyHitbox());
  }

  function platformTopAt(index, worldX) {
    if (index >= GARDEN_LAYOUT.length) {
      const link = PLATFORM_LINKS[index - GARDEN_LAYOUT.length];
      const progress = Math.max(0, Math.min(1, (worldX - link.startX) / (link.endX - link.startX)));
      const leftY = platformTopAt(link.leftPlatform, link.startX);
      const rightY = platformTopAt(link.rightPlatform, link.endX);
      return leftY + (rightY - leftY) * progress;
    }
    const garden = GARDEN_LAYOUT[index];
    const platform = state.platforms[index];
    const bob = Math.sin(state.renderTime * 0.7 + garden.float) * 2.5;
    const pivotX = garden.x + garden.width / 2;
    const pivotY = garden.y + bob + garden.depth / 2;
    return pivotY + (worldX - pivotX) * Math.sin(platform.angle) -
      garden.depth / 2 * Math.cos(platform.angle) + 4;
  }

  function findLandingPlatform(previousBottom, previousPlatform) {
    const playerBox = getPlayerHitbox();
    const playerCenter = state.player.x + state.player.width / 2;
    const currentBottom = playerBox.y + playerBox.height;
    let landing = null;

    GARDEN_LAYOUT.forEach((garden, index) => {
      const angle = state.platforms[index].angle;
      const pivotX = garden.x + garden.width / 2;
      const pivotY = garden.y + Math.sin(state.renderTime * 0.7 + garden.float) * 2.5 +
        garden.depth / 2;
      const left = pivotX - garden.width / 2 * Math.cos(angle) + garden.depth / 2 * Math.sin(angle);
      const right = pivotX + garden.width / 2 * Math.cos(angle) + garden.depth / 2 * Math.sin(angle);
      const horizontalOverlap = playerBox.x + playerBox.width > left &&
        playerBox.x < right;
      if (!horizontalOverlap) return;

      const surfaceY = platformTopAt(index, playerCenter);
      const crossedTop = previousBottom <= surfaceY && currentBottom >= surfaceY;
      const stayedOnTop = previousPlatform === index &&
        previousBottom >= surfaceY - 10 && previousBottom <= surfaceY + 10 &&
        currentBottom >= surfaceY - 12;
      if ((crossedTop || stayedOnTop) && (landing === null || surfaceY < landing.surfaceY)) {
        landing = { index, surfaceY };
      }
    });

    if (state.level >= 2) {
      PLATFORM_LINKS.forEach((link, linkIndex) => {
        const index = GARDEN_LAYOUT.length + linkIndex;
        const horizontalOverlap = playerBox.x + playerBox.width > link.startX &&
          playerBox.x < link.endX;
        if (!horizontalOverlap) return;

        const surfaceY = platformTopAt(index, playerCenter);
        const crossedTop = previousBottom <= surfaceY && currentBottom >= surfaceY;
        const stayedOnTop = previousPlatform === index &&
          previousBottom >= surfaceY - 12 && previousBottom <= surfaceY + 12 &&
          currentBottom >= surfaceY - 14;
        if ((crossedTop || stayedOnTop) && (landing === null || surfaceY < landing.surfaceY)) {
          landing = { index, surfaceY };
        }
      });
    }

    return landing;
  }

  function findPlatformLinkWalkSupport(previousX, previousBottom, previousPlatform, nextX, dt) {
    if (state.level < 2 || previousPlatform === null) return null;
    const player = state.player;
    const previousCenter = previousX + player.width / 2;
    const nextCenter = nextX + player.width / 2;

    for (let linkIndex = 0; linkIndex < PLATFORM_LINKS.length; linkIndex += 1) {
      const link = PLATFORM_LINKS[linkIndex];
      const linkPlatformIndex = GARDEN_LAYOUT.length + linkIndex;
      const onLink = previousPlatform === linkPlatformIndex;
      const enteringFromLeft = previousPlatform === link.leftPlatform &&
        previousCenter <= link.startX + player.width / 2 && nextCenter >= link.startX;
      const enteringFromRight = previousPlatform === link.rightPlatform &&
        previousCenter >= link.endX - player.width / 2 && nextCenter <= link.endX;
      if (!onLink && !enteringFromLeft && !enteringFromRight) continue;
      if (nextCenter < link.startX || nextCenter > link.endX) continue;

      const previousSurfaceY = platformTopAt(previousPlatform, previousCenter);
      const nextSurfaceY = platformTopAt(linkPlatformIndex, nextCenter);
      const slope = Math.abs(
        platformTopAt(link.rightPlatform, link.endX) -
        platformTopAt(link.leftPlatform, link.startX)
      ) / (link.endX - link.startX);
      const maximumStep = slope * Math.abs(nextCenter - previousCenter) + 24;
      const frameAllowance = 1550 * dt * dt;
      if (Math.abs(previousBottom - previousSurfaceY) > 12 + frameAllowance ||
        Math.abs(nextSurfaceY - previousSurfaceY) > maximumStep) continue;

      return { index: linkPlatformIndex, surfaceY: nextSurfaceY };
    }

    return null;
  }

  function platformStability(platform) {
    const strain = Math.abs(platform.angle) / MAX_PLATFORM_ANGLE * 0.72 +
      Math.abs(platform.angularVelocity) * 0.07;
    return Math.max(0, Math.min(1, 1 - strain));
  }

  function updatePlatformBalance(dt, direction) {
    const manuallyStabilizing = state.touchStabilizing || keys.has("ShiftLeft") || keys.has("ShiftRight");
    const playerCenter = state.player.x + state.player.width / 2;
    const activePlatformCount = getLevelConfig().activePlatformCount;
    state.platforms.forEach((platform, index) => {
      if (index >= activePlatformCount) {
        platform.angle = 0;
        platform.angularVelocity = 0;
        return;
      }
      const garden = GARDEN_LAYOUT[index];
      const switchStabilizing = state.switches[index] && state.switches[index].active;
      const center = garden.x + garden.width / 2;
      const proximity = Math.max(0, 1 - Math.abs(playerCenter - center) / (garden.width * 0.7));
      const breeze = Math.sin(state.elapsed * 1.35 + index * 2.15) * 0.68;
      const movementForce = state.player.moving ? direction * proximity * 1.15 : 0;
      const spring = manuallyStabilizing ? 27 : switchStabilizing ? 20 : 9;
      const damping = manuallyStabilizing ? 11 : switchStabilizing ? 8 : 3.2;
      const forceScale = manuallyStabilizing ? 0.34 : switchStabilizing ? 0.45 : 1;
      const acceleration = (breeze + movementForce) * forceScale -
        platform.angle * spring - platform.angularVelocity * damping;

      platform.angularVelocity += acceleration * dt;
      platform.angle += platform.angularVelocity * dt;
      if (Math.abs(platform.angle) > MAX_PLATFORM_ANGLE) {
        platform.angle = Math.sign(platform.angle) * MAX_PLATFORM_ANGLE;
        platform.angularVelocity *= -0.2;
      }
    });
  }

  function applyLandingForce(worldX, impactSpeed) {
    const index = nearestPlatformIndex(worldX);
    if (index >= getLevelConfig().activePlatformCount) return;
    const garden = GARDEN_LAYOUT[index];
    const center = garden.x + garden.width / 2;
    const leverage = Math.max(-1, Math.min(1, (worldX - center) / (garden.width / 2)));
    if (Math.abs(leverage) < 0.08) return;
    state.platforms[index].angularVelocity += leverage * Math.min(2.2, impactSpeed / 220);
  }

  function triggerExternalJolt() {
    const level = getLevelConfig();
    const targetIndex = Math.floor(Math.random() * level.activePlatformCount);
    const direction = Math.random() < 0.5 ? -1 : 1;
    const intensity = level.joltIntensity + Math.random() * level.joltIntensityVariation;
    const manuallyStabilizing = state.touchStabilizing || keys.has("ShiftLeft") || keys.has("ShiftRight");

    state.platforms.forEach((platform, index) => {
      if (index >= level.activePlatformCount) return;
      const distance = Math.abs(index - targetIndex);
      const chaoticSpread = level.chaoticJoltSpread && index !== targetIndex;
      const share = index === targetIndex
        ? 1
        : chaoticSpread
          ? Math.random() < 0.82 ? (0.25 + Math.random() * 0.75) / distance : 0
          : 0.2 / distance;
      const impulseDirection = chaoticSpread && Math.random() < 0.5 ? -direction : direction;
      const manualMitigation = manuallyStabilizing ? 0.48 : 1;
      const switchMitigation = state.switches[index] && state.switches[index].active ? 0.42 : 1;
      platform.angularVelocity += impulseDirection * intensity * share * manualMitigation * switchMitigation;
    });

    const garden = GARDEN_LAYOUT[targetIndex];
    const x = garden.x + garden.width / 2;
    const y = garden.y + garden.depth / 2;
    state.joltEffects.push({ targetIndex, age: 0 });
    addParticle(x, y, "#f2c77f", 18, 145);
    playTone(245, 0.12);

    state.joltTimer = 1.65;
    joltNotice.hidden = false;
    joltNotice.classList.remove("is-entering");
    void joltNotice.offsetWidth;
    joltNotice.classList.add("is-entering");
    canvasWrap.classList.remove("is-jolting");
    void canvasWrap.offsetWidth;
    canvasWrap.classList.add("is-jolting");
  }

  function activateEmpPulse() {
    if (state.empTargetSwitch === null) return;
    state.empLockedSwitch = state.empTargetSwitch;
    state.empWarningTimer = 0;
    state.empLockTimer = 2.4;
    const targetX = state.switches[state.empTargetSwitch].x;
    state.empShockwaves.push({ x: targetX, y: FLOOR - 38, age: 0, duration: 1.7 });
    addParticle(targetX, FLOOR - 38, "#aeb9ff", 26, 210);
    playTone(220, 0.48, { type: "sawtooth", volume: 0.075 });
    playTone(440, 0.42, { type: "triangle", volume: 0.035 });
    playFilteredNoise(0.38, 1250, 0.035);
    empNotice.classList.remove("is-entering");
    empNotice.classList.add("is-active");
  }

  function updateEmpSystem(dt) {
    if (state.empLockTimer > 0) {
      state.empLockTimer = Math.max(0, state.empLockTimer - dt);
      if (state.empLockTimer === 0) {
        state.empLockedSwitch = null;
        state.empTargetSwitch = null;
        const level = getLevelConfig();
        state.empClock = level.empInterval + Math.random() * level.empIntervalVariation;
        empNotice.classList.remove("is-active");
      }
      return;
    }

    if (state.empWarningTimer > 0) {
      state.empWarningTimer = Math.max(0, state.empWarningTimer - dt);
      if (state.empWarningTimer === 0) activateEmpPulse();
      return;
    }

    if (state.empClock === null || state.lastUsedSwitch === null) return;
    state.empClock -= dt;
    if (state.empClock <= 0) {
      state.empTargetSwitch = state.lastUsedSwitch;
      state.empWarningTimer = 1.2;
      playEmpWarning();
      empNotice.classList.remove("is-active", "is-entering");
      void empNotice.offsetWidth;
      empNotice.classList.add("is-entering");
    }
  }

  function updateEmpNotice() {
    const warning = state.empWarningTimer > 0;
    const locked = state.empLockTimer > 0 && state.empLockedSwitch !== null;
    const visible = state.mode === "running" && (warning || locked);
    empNotice.hidden = !visible;
    if (!visible) return;

    const switchIndex = warning ? state.empTargetSwitch : state.empLockedSwitch;
    const seconds = Math.ceil(warning ? state.empWarningTimer : state.empLockTimer);
    empNoticeTitle.textContent = warning ? "EMP WARNING" : "EMP ACTIVE";
    empNoticeMessage.textContent = warning
      ? `${getDeviceName()} ${switchIndex + 1} SWITCH LOCKS IN ${seconds}S`
      : `${getDeviceName()} ${switchIndex + 1} SWITCH LOCKED · ${seconds}S`;
  }

  function updateRunHud() {
    const active = state.mode === "running" || state.mode === "paused";
    runHud.hidden = !active;
    stabilizeButton.hidden = !active;
    if (!active) return;

    const playerCenter = state.player.x + state.player.width / 2;
    const platformIndex = nearestPlatformIndex(playerCenter);
    const platform = state.platforms[platformIndex];
    const stability = Math.round(platformStability(platform) * 100);
    const degrees = Math.round(platform.angle * 180 / Math.PI);
    const angleText = `${degrees >= 0 ? "+" : ""}${degrees}°`;
    const stabilizing = state.touchStabilizing || keys.has("ShiftLeft") || keys.has("ShiftRight");
    const jolted = state.mode === "running" && state.joltTimer > 0;
    const switchStabilizing = state.switches[platformIndex] && state.switches[platformIndex].active;
    const feedback = jolted
      ? stabilizing ? "STEADYING JOLT" : switchStabilizing ? "SWITCH ABSORBING JOLT" : "JOLT! HOLD SHIFT"
      : stabilizing ? "STABILIZING" : switchStabilizing ? "SWITCH STABILIZING" : stability >= 90 ? "BALANCED" : "HOLD SHIFT TO STEADY";
    const level = state.level;
    const activeSwitches = state.switches.filter((gardenSwitch) => gardenSwitch.active).length;
    const empState = state.empWarningTimer > 0
      ? `WARN ${Math.ceil(state.empWarningTimer)}S`
      : state.empLockTimer > 0
        ? `LOCK ${Math.ceil(state.empLockTimer)}S`
        : state.lastUsedSwitch === null
          ? "STANDBY"
          : `IN ${Math.ceil(state.empClock)}S`;
    const empWarning = state.empWarningTimer > 0;
    const empLocked = state.empLockTimer > 0;
    const objectiveProgress = Math.min(3, state.prunedTips);

    hudLevel.textContent = String(level).padStart(2, "0");
    hudStability.textContent = `${stability}%`;
    hudPlatformAngle.textContent = angleText;
    hudStabilityFeedback.textContent = feedback;
    hudSwitches.textContent = `${activeSwitches} / ${state.switches.length}`;
    hudEmpState.textContent = empState;
    hudEmpState.classList.toggle("is-warning", empWarning);
    hudEmpState.classList.toggle("is-locked", empLocked);
    hudObjective.textContent = `${objectiveProgress} / 3`;
    hudStabilityFill.style.width = `${stability}%`;
    hudObjectiveFill.style.width = `${objectiveProgress / 3 * 100}%`;
    hudStabilityMeter.setAttribute("aria-valuenow", String(stability));
    hudObjectiveMeter.setAttribute("aria-valuenow", String(objectiveProgress));
  }

  function updateInteractButton() {
    const gardenSwitch = state.mode === "running" ? findNearbySwitch() : null;
    interactButton.hidden = !gardenSwitch;
    if (gardenSwitch) {
      const switchIndex = state.switches.indexOf(gardenSwitch);
      const locked = state.empLockedSwitch === switchIndex && state.empLockTimer > 0;
      const deviceName = getDeviceName();
      const switchName = state.level === 1 ? "ring" : state.level === 3 ? "gyro array" : "gyro node";
      interactButton.disabled = locked;
      interactButton.firstChild.textContent = locked
        ? `${deviceName} ${switchIndex + 1} · EMP LOCK `
        : `${deviceName} ${switchIndex + 1} · POWER ${gardenSwitch.active ? "OFF " : "ON "}`;
      interactButton.setAttribute(
        "aria-label",
        locked
          ? `${switchName} ${switchIndex + 1} switch temporarily locked by EMP`
          : gardenSwitch.active
            ? `Turn off ${switchName} ${switchIndex + 1} and its terrace stabilizer`
            : `Power ${switchName} ${switchIndex + 1} and stabilize its terrace`
      );
    } else {
      interactButton.disabled = false;
    }
  }

  function getAudioContext() {
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) return null;
    state.audio = state.audio || new AudioContextConstructor();
    if (!state.audioMaster) {
      state.audioMaster = state.audio.createGain();
      state.audioMaster.gain.value = 0.65;
      state.audioMaster.connect(state.audio.destination);
    }
    if (state.audio.state === "suspended") {
      state.audio.resume().catch((error) => console.warn("Audio could not be resumed.", error));
    }
    return state.audio;
  }

  function playTone(frequency, duration, options = {}) {
    if (!state.sound) return;
    try {
      const audio = getAudioContext();
      if (!audio) return;
      const oscillator = state.audio.createOscillator();
      const gain = state.audio.createGain();
      const startAt = audio.currentTime + (options.delay || 0);
      const peak = options.volume === undefined ? 0.06 : options.volume;
      oscillator.type = options.type || "sine";
      oscillator.frequency.setValueAtTime(frequency, startAt);
      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.exponentialRampToValueAtTime(peak, startAt + Math.min(0.025, duration * 0.2));
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
      oscillator.connect(gain);
      gain.connect(state.audioMaster);
      oscillator.onended = () => {
        oscillator.disconnect();
        gain.disconnect();
      };
      oscillator.start(startAt);
      oscillator.stop(startAt + duration);
    } catch (error) {
      console.warn("Sound effects could not be played.", error);
    }
  }

  function playFilteredNoise(duration, cutoff, volume) {
    if (!state.sound) return;
    try {
      const audio = getAudioContext();
      if (!audio) return;
      const frameCount = Math.ceil(audio.sampleRate * duration);
      const buffer = audio.createBuffer(1, frameCount, audio.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < frameCount; index += 1) {
        samples[index] = Math.random() * 2 - 1;
      }

      const source = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      source.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.value = cutoff;
      gain.gain.setValueAtTime(volume, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(state.audioMaster);
      source.onended = () => {
        source.disconnect();
        filter.disconnect();
        gain.disconnect();
      };
      source.start();
      source.stop(audio.currentTime + duration);
    } catch (error) {
      console.warn("Noise effect could not be played.", error);
    }
  }

  function playSwitchSound(activating) {
    if (activating) {
      playTone(520, 0.14, { type: "triangle", volume: 0.065 });
      playTone(780, 0.2, { delay: 0.08, volume: 0.055 });
      return;
    }
    playTone(330, 0.16, { type: "triangle", volume: 0.055 });
    playTone(220, 0.2, { delay: 0.06, volume: 0.045 });
  }

  function playEmpWarning() {
    playTone(740, 0.13, { type: "triangle", volume: 0.06 });
    playTone(988, 0.18, { delay: 0.19, volume: 0.055 });
  }

  function startAmbientMusic() {
    if (!state.sound || state.ambientGain) return;
    try {
      const audio = getAudioContext();
      if (!audio) return;

      const ambientGain = audio.createGain();
      ambientGain.gain.setValueAtTime(0.001, audio.currentTime);
      ambientGain.gain.exponentialRampToValueAtTime(0.55, audio.currentTime + 1.2);
      ambientGain.connect(state.audioMaster);
      state.ambientGain = ambientGain;
      state.ambientNodes.push(ambientGain);

      const frameCount = audio.sampleRate * 2;
      const buffer = audio.createBuffer(1, frameCount, audio.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let index = 0; index < frameCount; index += 1) {
        samples[index] = (Math.random() * 2 - 1) * 0.35;
      }
      const wind = audio.createBufferSource();
      const windFilter = audio.createBiquadFilter();
      const windGain = audio.createGain();
      wind.buffer = buffer;
      wind.loop = true;
      windFilter.type = "lowpass";
      windFilter.frequency.value = 680;
      windGain.gain.value = 0.16;
      wind.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(ambientGain);
      wind.start();
      state.ambientSources.push(wind);
      state.ambientNodes.push(wind, windFilter, windGain);

      [[146.83, 0.009], [220, 0.006]].forEach(([frequency, volume]) => {
        const pad = audio.createOscillator();
        const padGain = audio.createGain();
        pad.type = "sine";
        pad.frequency.value = frequency;
        padGain.gain.value = volume;
        pad.connect(padGain);
        padGain.connect(ambientGain);
        pad.start();
        state.ambientSources.push(pad);
        state.ambientNodes.push(pad, padGain);
      });

      const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 659.25, 493.88];
      let note = 0;
      playTone(melody[note], 1.25, { volume: 0.027 });
      state.ambientTimer = window.setInterval(() => {
        playTone(melody[note], 1.25, { volume: 0.027 });
        note = (note + 1) % melody.length;
      }, 2600);
    } catch (error) {
      console.warn("Nature ambience could not be started.", error);
    }
  }

  function stopAmbientMusic() {
    if (state.ambientTimer !== null) {
      window.clearInterval(state.ambientTimer);
      state.ambientTimer = null;
    }
    if (!state.audio) return;
    const stopAt = state.audio.currentTime + 0.18;
    state.ambientSources.forEach((source) => {
      source.stop(stopAt);
    });
    state.ambientNodes.forEach((node) => node.disconnect());
    state.ambientSources = [];
    state.ambientNodes = [];
    state.ambientGain = null;
  }

  function updateSoundControls() {
    const soundText = state.sound ? "SOUND ON" : "SOUND OFF";
    const soundEnabled = String(state.sound);
    soundLabel.textContent = soundText;
    soundToggle.setAttribute("aria-pressed", soundEnabled);
    soundToggle.setAttribute(
      "aria-label",
      state.sound ? "Turn game sounds and nature music off" : "Turn game sounds and nature music on"
    );
    menuSoundToggle.textContent = `♫ ${soundText}`;
    menuSoundToggle.setAttribute("aria-pressed", soundEnabled);
    menuSoundToggle.setAttribute(
      "aria-label",
      state.sound ? "Turn game sounds and nature music off" : "Turn game sounds and nature music on"
    );
  }

  function toggleGameSound() {
    state.sound = !state.sound;
    updateSoundControls();
    if (state.sound) {
      startAmbientMusic();
      playTone(520, 0.07);
    } else {
      stopAmbientMusic();
    }
  }

  function addParticle(x, y, color, count, speed) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = speed * (0.35 + Math.random() * 0.75);
      state.particles.push({
        x, y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - speed * 0.25,
        life: 0.45 + Math.random() * 0.45,
        maxLife: 0.9,
        size: 2 + Math.random() * 3,
        color
      });
    }
  }

  function spawnThings() {
    const level = getLevelConfig();
    const speed = level.obstacleSpeed;
    const spawnRoll = Math.random();
    const branchTangleChance = level.branchTangleChance || 0;
    if (spawnRoll < branchTangleChance) {
      const size = 84 + Math.random() * 18;
      state.obstacles.push({
        type: "branchTangle",
        x: WIDTH + size,
        y: FLOOR - size * 0.88,
        size,
        speed: speed * (0.84 + Math.random() * 0.12),
        rotation: (Math.random() - 0.5) * 0.3,
        spin: (Math.random() - 0.5) * 0.55,
        growth: 0,
        phase: Math.random() * Math.PI * 2
      });
    } else if (spawnRoll < branchTangleChance + level.branchKnotChance) {
      const size = 62 + Math.random() * 10;
      state.obstacles.push({
        type: "branchKnot",
        x: WIDTH + size,
        y: FLOOR - size * 0.9,
        size,
        speed: speed * (0.78 + Math.random() * 0.1),
        rotation: (Math.random() - 0.5) * 0.2,
        spin: (Math.random() - 0.5) * 0.45,
        growth: 0,
        phase: Math.random() * Math.PI * 2
      });
    } else if (spawnRoll < 0.68) {
      const size = 27 + Math.random() * 13;
      state.obstacles.push({
        x: WIDTH + size,
        y: FLOOR - size * 0.78,
        size,
        speed: speed * (0.82 + Math.random() * 0.18),
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 3
      });
    } else {
      const y = FLOOR - 75 - Math.random() * 110;
      state.dew.push({ x: WIDTH + 15, y, radius: 11, speed, phase: Math.random() * 6 });
    }
    if (Math.random() < 0.34) {
      const y = FLOOR - 85 - Math.random() * 95;
      state.dew.push({ x: WIDTH + 150, y, radius: 9, speed, phase: Math.random() * 6 });
    }
  }

  function overlaps(a, b) {
    return a.x < b.x + b.width && a.x + a.width > b.x &&
      a.y < b.y + b.height && a.y + a.height > b.y;
  }

  function update(dt) {
    if (state.mode !== "running") return;
    state.elapsed += dt;
    state.gyroSoundCooldown = Math.max(0, state.gyroSoundCooldown - dt);
    state.platformSoundCooldown = Math.max(0, state.platformSoundCooldown - dt);
    state.joltTimer = Math.max(0, state.joltTimer - dt);
    state.joltClock -= dt;
    if (state.joltClock <= 0) {
      triggerExternalJolt();
      const level = getLevelConfig();
      state.joltClock = level.joltInterval + Math.random() * level.joltIntervalVariation;
    }
    state.joltEffects.forEach((effect) => { effect.age += dt; });
    state.joltEffects = state.joltEffects.filter((effect) => effect.age < 1.2);
    updateEmpSystem(dt);
    state.empShockwaves.forEach((shockwave) => { shockwave.age += dt; });
    state.empShockwaves = state.empShockwaves.filter((shockwave) => shockwave.age < shockwave.duration);
    state.invulnerable = Math.max(0, state.invulnerable - dt);
    state.switchMessageTimer = Math.max(0, state.switchMessageTimer - dt);
    state.gyroMessageTimer = Math.max(0, state.gyroMessageTimer - dt);
    state.pruneCooldown = Math.max(0, state.pruneCooldown - dt);
    state.canopyFlashTimer = Math.max(0, state.canopyFlashTimer - dt);
    const ringDirection = (keys.has("KeyL") ? 1 : 0) - (keys.has("KeyJ") ? 1 : 0);
    const selectedRing = state.selectedRing;
    const ringSwitchLocked = selectedRing !== null &&
      state.empLockedSwitch === selectedRing && state.empLockTimer > 0;
    const ringCanRotate = selectedRing !== null && state.switches[selectedRing].active && !ringSwitchLocked;
    state.ringAngles.forEach((angle, index) => {
      const targetVelocity = ringCanRotate && index === selectedRing ? ringDirection * 2.4 : 0;
      const smoothing = 1 - Math.exp(-24 * dt);
      const velocity = state.ringAngularVelocities[index] +
        (targetVelocity - state.ringAngularVelocities[index]) * smoothing;
      state.ringAngularVelocities[index] = velocity;
      state.ringAngles[index] = (angle + velocity * dt + Math.PI * 2) % (Math.PI * 2);
    });
    if (ringCanRotate && ringDirection !== 0) {
      state.gyroMessage = "";
      state.gyroMessageTimer = 0;
      if (state.gyroSoundCooldown <= 0) {
        playTone(370 + state.ringAngles[selectedRing] * 38, 0.11, { type: "triangle", volume: 0.025 });
        state.gyroSoundCooldown = 0.34;
      }
    }
    state.spawnClock -= dt;
    if (state.spawnClock <= 0) {
      spawnThings();
      const level = getLevelConfig();
      state.spawnClock = level.spawnInterval + Math.random() * 0.8;
    }

    const player = state.player;
    const previousX = player.x;
    const keyboardDirection = (keys.has("ArrowRight") || keys.has("KeyD") ? 1 : 0) -
      (keys.has("ArrowLeft") || keys.has("KeyA") ? 1 : 0);
    const direction = keyboardDirection || (state.gyroEnabled ? state.tilt : 0);
    player.moving = Math.abs(direction) > 0.1;
    if (player.moving) {
      player.x += direction * 330 * dt;
      player.facing = Math.sign(direction);
    }
    player.x = Math.max(28, Math.min(WIDTH - player.width - 26, player.x));
    const previousBottom = player.y + player.height;
    const previousPlatform = player.groundedPlatform;
    const wasGrounded = player.grounded;
    player.grounded = false;
    player.groundedPlatform = null;
    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    const impactSpeed = player.vy;
    const platformLanding = player.vy >= 0
      ? findLandingPlatform(previousBottom, previousPlatform)
      : null;
    if (platformLanding) {
      if (!wasGrounded || previousPlatform !== platformLanding.index) {
        applyLandingForce(player.x + player.width / 2, impactSpeed);
      }
      player.y = platformLanding.surfaceY - player.height;
      player.vy = 0;
      player.grounded = true;
      player.groundedPlatform = platformLanding.index;
    } else {
      const linkSupport = findPlatformLinkWalkSupport(
        previousX,
        previousBottom,
        previousPlatform,
        player.x,
        dt
      );
      if (linkSupport) {
        player.y = linkSupport.surfaceY - player.height;
        player.vy = 0;
        player.grounded = true;
        player.groundedPlatform = linkSupport.index;
      }
    }
    if (!player.grounded && player.y + player.height >= FLOOR) {
      if (impactSpeed > 0 && (!wasGrounded || previousPlatform !== null)) {
        applyLandingForce(player.x + player.width / 2, impactSpeed);
      }
      player.y = FLOOR - player.height;
      player.vy = 0;
      player.grounded = true;
      player.groundedPlatform = null;
    }
    updatePlatformBalance(dt, direction);
    const activePlatforms = state.platforms.slice(0, getLevelConfig().activePlatformCount);
    const strongestPlatformMotion = activePlatforms.reduce(
      (strongest, platform) => Math.max(strongest, Math.abs(platform.angularVelocity)),
      0
    );
    if (strongestPlatformMotion > 0.72 && state.platformSoundCooldown <= 0) {
      playTone(145 + Math.min(90, strongestPlatformMotion * 24), 0.14, { volume: 0.018 });
      state.platformSoundCooldown = 0.72;
    }

    const playerBox = getPlayerHitbox();
    let hitObstacle = false;
    state.obstacles = state.obstacles.filter((obstacle) => {
      obstacle.x -= obstacle.speed * dt;
      obstacle.rotation += obstacle.spin * dt;
      const isBranchObstacle = obstacle.type === "branchKnot" || obstacle.type === "branchTangle";
      if (isBranchObstacle) {
        obstacle.growth = Math.min(1, obstacle.growth + dt * 1.2);
      }
      const box = obstacle.type === "branchTangle"
        ? { x: obstacle.x + 3, y: obstacle.y + 4, width: obstacle.size - 6, height: obstacle.size - 8 }
        : obstacle.type === "branchKnot"
          ? { x: obstacle.x + 4, y: obstacle.y + 8, width: obstacle.size - 8, height: obstacle.size - 12 }
        : { x: obstacle.x + 5, y: obstacle.y + 5, width: obstacle.size - 10, height: obstacle.size - 6 };
      if (state.invulnerable <= 0 && overlaps(playerBox, box)) {
        hitObstacle = true;
        return false;
      }
      return obstacle.x + obstacle.size > -30;
    });
    if (hitObstacle) {
      addParticle(player.x + player.width / 2, FLOOR - 8, "#f29d75", 12, 115);
      showGameOver();
      return;
    }

    state.dew = state.dew.filter((drop) => {
      drop.x -= drop.speed * dt;
      drop.phase += dt * 3;
      const box = { x: drop.x - drop.radius, y: drop.y - drop.radius, width: drop.radius * 2, height: drop.radius * 2 };
      if (overlaps(playerBox, box)) {
        state.score += 1;
        scoreDisplay.textContent = formatScore(state.score);
        addParticle(drop.x, drop.y, "#c8f287", 11, 95);
        playTone(650 + Math.random() * 160, 0.09);
        return false;
      }
      return drop.x > -20;
    });

    state.particles = state.particles.filter((particle) => {
      particle.life -= dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      particle.vy += 230 * dt;
      return particle.life > 0;
    });
  }

  function drawBackground(time) {
    const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
    sky.addColorStop(0, "#173d38");
    sky.addColorStop(0.54, "#416c58");
    sky.addColorStop(1, "#607951");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const glow = ctx.createRadialGradient(720, 120, 10, 720, 120, 310);
    glow.addColorStop(0, "rgba(225, 238, 167, .25)");
    glow.addColorStop(1, "rgba(201, 231, 139, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(360, 0, 600, 390);

    ctx.fillStyle = "rgba(225, 239, 177, .84)";
    ctx.beginPath();
    ctx.arc(720, 113, 29, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(251, 250, 210, .57)";
    ctx.beginPath();
    ctx.arc(710, 105, 7, 0, Math.PI * 2);
    ctx.fill();

    state.scenery.forEach((star) => {
      const opacity = 0.12 + (Math.sin(time * 0.8 + star.phase) + 1) * 0.13;
      ctx.fillStyle = `rgba(239, 247, 204, ${opacity})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });

    drawMist(time, 263, 0.09);
    drawHill("#52775a", 349, 30, 0.004, time * 7);
    drawHill("#395b47", 397, 43, 0.006, -time * 11);
    drawFloatingGardens(time);

    const ground = ctx.createLinearGradient(0, FLOOR, 0, HEIGHT);
    ground.addColorStop(0, "#527443");
    ground.addColorStop(1, "#294739");
    ctx.fillStyle = ground;
    ctx.fillRect(0, FLOOR, WIDTH, HEIGHT - FLOOR);
    ctx.fillStyle = "#b0c779";
    ctx.fillRect(0, FLOOR, WIDTH, 3);
    ctx.fillStyle = "rgba(205, 233, 155, .39)";
    for (let x = 0; x < WIDTH; x += 29) {
      const offset = (time * 42) % 29;
      ctx.fillRect((x - offset + WIDTH) % WIDTH, FLOOR + 18 + (x % 3) * 10, 10, 2);
    }
    drawGroundDetails(time);
  }

  function drawHill(color, baseY, amplitude, frequency, offset) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= WIDTH; x += 8) {
      const y = baseY + Math.sin((x + offset) * frequency) * amplitude +
        Math.sin((x + offset) * frequency * 2.4) * amplitude * 0.24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(WIDTH, FLOOR);
    ctx.lineTo(0, FLOOR);
    ctx.closePath();
    ctx.fill();
  }

  function drawMist(time, y, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = "#d8e6bf";
    for (let i = 0; i < 5; i += 1) {
      const x = ((i * 238 + time * (8 + i)) % (WIDTH + 220)) - 110;
      const driftY = y + Math.sin(time * 0.22 + i * 2) * 10;
      ctx.beginPath();
      ctx.ellipse(x, driftY, 104, 13, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 62, driftY + 3, 73, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFloatingGardens(time) {
    if (state.level >= 2) drawPlatformLinks();
    if (state.level === 3) drawGyroscopeLinks();
    GARDEN_LAYOUT.forEach((garden, index) => {
      const bob = Math.sin(time * 0.7 + garden.float) * 2.5;
      const y = garden.y + bob;
      const pivotX = garden.x + garden.width / 2;
      const pivotY = y + garden.depth * 0.5;
      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(state.platforms[index].angle);
      ctx.translate(-pivotX, -pivotY);
      if (state.switches[index] && state.switches[index].active) drawGardenGlow(garden.treeX, y - 42);
      drawFloatingIsland(garden.x, y, garden.width, garden.depth, garden.wood, garden.float);
      drawMiniTree(garden.treeX, y - 2, garden.scale, garden.palette, index === 1 ? state.prunedTips : 0);
      if (state.level === 1 && index === 1) drawGimbalArray(garden.treeX, y - 66);
      if (state.level >= 2) drawGyroscopeNode(garden.treeX, y - 66, index);
      drawStone(garden.x + garden.width * 0.18, y + 3, 13, "#a9a58a");
      drawStone(garden.x + garden.width * 0.82, y + 2, 10, "#898d77");
      drawGrassTuft(garden.x + garden.width * 0.36, y + 2, 0.8);
      drawGrassTuft(garden.x + garden.width * 0.68, y + 3, 0.65);
      ctx.restore();
    });

    drawFloatingPebble(318, 342 + Math.sin(time * 0.9) * 4, 17);
    drawFloatingPebble(614, 220 + Math.sin(time * 0.8 + 1) * 5, 12);
  }

  function drawPlatformLinks() {
    PLATFORM_LINKS.forEach((link) => {
      const startY = platformTopAt(link.leftPlatform, link.startX);
      const endY = platformTopAt(link.rightPlatform, link.endX);
      const middleX = (link.startX + link.endX) / 2;
      const middleY = (startY + endY) / 2;

      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(36, 48, 37, .8)";
      ctx.lineWidth = 15;
      ctx.beginPath();
      ctx.moveTo(link.startX, startY + 5);
      ctx.lineTo(link.endX, endY + 5);
      ctx.stroke();
      ctx.strokeStyle = "#98734f";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(link.startX, startY + 3);
      ctx.lineTo(link.endX, endY + 3);
      ctx.stroke();
      ctx.strokeStyle = "rgba(91, 71, 48, .85)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let plank = 0.12; plank < 0.96; plank += 0.16) {
        const x = link.startX + (link.endX - link.startX) * plank;
        const y = startY + (endY - startY) * plank;
        ctx.moveTo(x - 2, y - 1);
        ctx.lineTo(x + 2, y + 7);
      }
      ctx.stroke();
      ctx.strokeStyle = "rgba(143, 166, 105, .78)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(link.startX + 4, startY - 5);
      ctx.quadraticCurveTo(middleX, middleY - 11, link.endX - 4, endY - 5);
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawGyroscopeLinks() {
    PLATFORM_LINKS.forEach((link, index) => {
      const startY = platformTopAt(link.leftPlatform, link.startX) - 66;
      const endY = platformTopAt(link.rightPlatform, link.endX) - 66;
      ctx.save();
      ctx.strokeStyle = index === 0 ? "rgba(201, 231, 154, .8)" : "rgba(145, 210, 195, .8)";
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 5]);
      ctx.lineDashOffset = -state.elapsed * 18;
      ctx.beginPath();
      ctx.moveTo(link.startX, startY);
      ctx.lineTo(link.endX, endY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#e4f2b4";
      ctx.beginPath();
      ctx.arc(link.startX, startY, 2.5, 0, Math.PI * 2);
      ctx.arc(link.endX, endY, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  }

  function drawGyroscopeNode(x, y, index) {
    const colors = ["#d7d99a", "#88c4aa", "#9bb9dc"];
    const selected = state.selectedRing === index;
    const powered = state.switches[index].active;
    const locked = state.empLockedSwitch === index && state.empLockTimer > 0;
    const aligned = ringAligned(state.ringAngles[index]);
    const glowPulse = (Math.sin(state.renderTime * 5 + index) + 1) / 2;

    ctx.save();
    ctx.translate(x, y);
    if (state.level === 3) {
      ctx.save();
      ctx.rotate(Math.PI / 3 + Math.sin(state.renderTime * 0.8 + index) * 0.08);
      ctx.globalAlpha = powered || selected ? 0.75 : 0.42;
      ctx.strokeStyle = locked ? "#a9b5ff" : colors[index];
      ctx.lineWidth = 1.2;
      ctx.shadowColor = locked ? "#a9b5ff" : powered || selected ? colors[index] : "transparent";
      ctx.shadowBlur = powered || selected ? 4 + glowPulse * 5 : 0;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.ellipse(0, 0, 19, 32, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-Math.PI / 2);
      ctx.beginPath();
      ctx.ellipse(0, 0, 34, 10, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    ctx.rotate(state.ringAngles[index]);
    ctx.globalAlpha = selected || powered ? 1 : 0.72;
    ctx.strokeStyle = locked ? "#a9b5ff" : selected ? "#eaffb5" : colors[index];
    ctx.lineWidth = selected ? 2.8 : 1.8;
    ctx.shadowColor = locked ? "#a9b5ff" : selected ? "#eaffb5" : powered ? "#bde879" : "transparent";
    ctx.shadowBlur = selected ? 9 + glowPulse * 6 : powered ? 5 + glowPulse * 4 : 0;
    ctx.beginPath();
    ctx.ellipse(0, 0, 28, 17, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = aligned ? "#eaffb5" : colors[index];
    ctx.beginPath();
    ctx.arc(28, 0, selected ? 4.5 : 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = locked ? "#a9b5ff" : powered ? "#bde879" : "#c4bd87";
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawJoltEffects(time) {
    state.joltEffects.forEach((effect) => {
      const garden = GARDEN_LAYOUT[effect.targetIndex];
      const platform = state.platforms[effect.targetIndex];
      const progress = effect.age / 1.2;
      const bob = Math.sin(time * 0.7 + garden.float) * 2.5;
      const pivotX = garden.x + garden.width / 2;
      const pivotY = garden.y + bob + garden.depth * 0.5;

      ctx.save();
      ctx.translate(pivotX, pivotY);
      ctx.rotate(platform.angle);
      ctx.globalAlpha = 1 - progress;
      ctx.strokeStyle = progress < 0.35 ? "#ffe0a6" : "#c8dca0";
      ctx.lineWidth = 2.5 * (1 - progress * 0.45);
      for (let ring = 0; ring < 3; ring += 1) {
        const expansion = progress * 88 + ring * 18;
        ctx.beginPath();
        ctx.ellipse(0, 0, 22 + expansion, 8 + expansion * 0.19, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawEmpShockwaves() {
    if (state.mode !== "running" && state.mode !== "paused") return;
    state.empShockwaves.forEach((shockwave) => {
      [0, 0.24, 0.48].forEach((delay, index) => {
        const progress = (shockwave.age - delay) / (shockwave.duration - delay);
        if (progress < 0 || progress > 1) return;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = (1 - progress) * 0.82;
        ctx.strokeStyle = index === 1 ? "#bbc5ff" : "#8fa8ff";
        ctx.lineWidth = 3.6 - progress * 1.8;
        ctx.shadowColor = "#8fa8ff";
        ctx.shadowBlur = 12 * (1 - progress);
        ctx.beginPath();
        ctx.arc(shockwave.x, shockwave.y, 18 + progress * 900, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });
    });
  }

  function drawGardenGlow(x, y) {
    const pulse = 0.88 + Math.sin(state.renderTime * 4 + x * 0.01) * 0.12;
    const radius = 96 * pulse;
    const glow = ctx.createRadialGradient(x, y, 4, x, y, radius);
    glow.addColorStop(0, "rgba(222, 248, 157, .37)");
    glow.addColorStop(1, "rgba(222, 248, 157, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius - 4, y - radius - 4, radius * 2 + 8, radius * 2 + 8);
  }

  function drawGimbalArray(x, y) {
    ctx.save();
    ctx.translate(x, y);

    if (state.canopyFlashTimer > 0) {
      ctx.globalAlpha = state.canopyFlashTimer / 0.7;
      const flash = ctx.createRadialGradient(0, 0, 5, 0, 0, 88);
      flash.addColorStop(0, "rgba(224, 252, 165, .62)");
      flash.addColorStop(1, "rgba(224, 252, 165, 0)");
      ctx.fillStyle = flash;
      ctx.fillRect(-90, -90, 180, 180);
      ctx.globalAlpha = 1;
    }

    const rings = [
      { radiusX: 64, radiusY: 35, tilt: 0, color: "#d7d99a", marker: "#f1f3bb" },
      { radiusX: 53, radiusY: 42, tilt: Math.PI / 3, color: "#88c4aa", marker: "#b1efd0" },
      { radiusX: 42, radiusY: 29, tilt: -Math.PI / 3, color: "#9bb9dc", marker: "#c5e0ff" }
    ];
    const aligned = canopyAligned();
    rings.slice(0, state.ringAngles.length).forEach((ring, index) => {
      const powered = state.switches[index].active;
      const selected = state.selectedRing === index;
      const glowPulse = (Math.sin(state.renderTime * 5 + index) + 1) / 2;
      ctx.save();
      ctx.rotate(state.ringAngles[index] + ring.tilt);
      ctx.strokeStyle = selected ? "#eaffb5" : ring.color;
      ctx.globalAlpha = selected ? 1 : powered ? 0.9 : 0.52;
      ctx.lineWidth = selected ? 3 : powered ? 2.2 : 1.6;
      ctx.shadowColor = selected ? "#eaffb5" : powered ? ring.marker : "transparent";
      ctx.shadowBlur = selected ? 10 + glowPulse * 6 : powered ? 5 + glowPulse * 4 : 0;
      if (index === 2) ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.ellipse(0, 0, ring.radiusX, ring.radiusY, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.setLineDash([]);

      ctx.fillStyle = ringAligned(state.ringAngles[index]) ? "#eaffb5" : selected ? "#eaffb5" : ring.marker;
      ctx.beginPath();
      ctx.arc(ring.radiusX, 0, selected ? 5 : 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.globalAlpha = 1;
    ctx.strokeStyle = aligned ? "#eaffb5" : "rgba(216, 224, 176, .65)";
    ctx.lineWidth = aligned ? 2.4 : 1.5;
    ctx.beginPath();
    ctx.arc(64, 0, aligned ? 7 : 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = aligned ? "#eaffb5" : "#c4bd87";
    ctx.beginPath();
    ctx.arc(64, 0, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFloatingIsland(x, y, width, depth, wooden, phase) {
    ctx.save();
    ctx.fillStyle = "rgba(18, 38, 29, .23)";
    ctx.beginPath();
    ctx.ellipse(x + width / 2, y + depth + 12, width * 0.42, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#745f47";
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 8);
    ctx.bezierCurveTo(x + width * 0.2, y - 1, x + width * 0.78, y + 1, x + width - 3, y + 7);
    ctx.lineTo(x + width - 13, y + depth * 0.52);
    ctx.quadraticCurveTo(x + width * 0.74, y + depth * 0.8, x + width * 0.52, y + depth);
    ctx.quadraticCurveTo(x + width * 0.31, y + depth * 0.85, x + 17, y + depth * 0.58);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#89724e";
    ctx.beginPath();
    ctx.moveTo(x + 18, y + depth * 0.56);
    ctx.quadraticCurveTo(x + width * 0.48, y + depth * 0.77, x + width - 17, y + depth * 0.49);
    ctx.lineTo(x + width - 21, y + depth * 0.69);
    ctx.quadraticCurveTo(x + width * 0.53, y + depth * 0.92, x + 24, y + depth * 0.71);
    ctx.closePath();
    ctx.fill();

    if (wooden) {
      ctx.strokeStyle = "#a47d4f";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 15);
      ctx.lineTo(x + width - 16, y + 15);
      ctx.stroke();
      ctx.strokeStyle = "#684e38";
      ctx.lineWidth = 3;
      for (let plank = 0; plank < 5; plank += 1) {
        const plankX = x + 31 + plank * ((width - 62) / 4);
        ctx.beginPath();
        ctx.moveTo(plankX, y + 15);
        ctx.lineTo(plankX + 1, y + depth * 0.52);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(222, 188, 123, .58)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 20, y + 13);
      ctx.lineTo(x + width - 20, y + 13);
      ctx.stroke();
    }

    ctx.fillStyle = "#729658";
    ctx.beginPath();
    ctx.moveTo(x, y + 6);
    ctx.bezierCurveTo(x + width * 0.2, y - 1, x + width * 0.78, y - 1, x + width, y + 6);
    ctx.quadraticCurveTo(x + width * 0.8, y + 13, x + width * 0.52, y + 10);
    ctx.quadraticCurveTo(x + width * 0.21, y + 14, x, y + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#a8c77a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 14, y + 5);
    ctx.quadraticCurveTo(x + width * 0.46, y - 1, x + width - 15, y + 5);
    ctx.stroke();

    ctx.strokeStyle = "rgba(179, 207, 123, .88)";
    ctx.lineWidth = 1.5;
    for (let tuft = 0; tuft < 8; tuft += 1) {
      const tuftX = x + 20 + tuft * ((width - 40) / 7);
      const tuftY = y + 4 + Math.sin(tuft * 4 + phase) * 2;
      ctx.beginPath();
      ctx.moveTo(tuftX, tuftY + 2);
      ctx.quadraticCurveTo(tuftX - 3, tuftY - 5, tuftX - 5, tuftY - 7);
      ctx.moveTo(tuftX + 1, tuftY + 1);
      ctx.quadraticCurveTo(tuftX + 5, tuftY - 4, tuftX + 6, tuftY - 6);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(99, 126, 73, .85)";
    ctx.lineWidth = 2;
    for (let vine = 0; vine < 3; vine += 1) {
      const vineX = x + width * (0.25 + vine * 0.25);
      const vineLength = 12 + ((vine * 13 + Math.floor(phase * 10)) % 15);
      ctx.beginPath();
      ctx.moveTo(vineX, y + depth * 0.7);
      ctx.quadraticCurveTo(vineX + Math.sin(phase + vine) * 6, y + depth + 3, vineX - 3, y + depth + vineLength);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawMiniTree(x, groundY, scale, palette, prunedTips) {
    ctx.save();
    ctx.translate(x, groundY);
    ctx.rotate(Math.sin(state.renderTime * 0.9 + x * 0.01) * 0.018);
    ctx.scale(scale, scale);
    ctx.lineCap = "round";

    ctx.strokeStyle = "#684e3a";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.bezierCurveTo(-8, -16, 8, -31, -2, -49);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-2, -27);
    ctx.quadraticCurveTo(-19, -39, -25, -51);
    ctx.moveTo(0, -38);
    ctx.quadraticCurveTo(17, -45, 22, -58);
    ctx.stroke();
    ctx.strokeStyle = "rgba(213, 176, 112, .72)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-1, -6);
    ctx.quadraticCurveTo(-4, -26, 0, -43);
    ctx.stroke();

    const leaves = [
      [-26, -54, 19, 12, palette[0]],
      [-12, -68, 23, 15, palette[1]],
      [12, -70, 24, 15, palette[2]],
      [28, -55, 18, 12, palette[1]],
      [2, -54, 25, 13, palette[0]]
    ];
    leaves.forEach(([leafX, leafY, width, height, color]) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(leafX, leafY, width, height, -0.12, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "rgba(207, 231, 152, .55)";
    ctx.beginPath();
    ctx.ellipse(-16, -69, 8, 4, -0.4, 0, Math.PI * 2);
    ctx.ellipse(8, -74, 9, 4, 0.2, 0, Math.PI * 2);
    ctx.fill();

    const shoots = [
      { x: -42, y: -59, angle: -0.75 },
      { x: 41, y: -60, angle: 0.75 },
      { x: 1, y: -86, angle: 0.1 }
    ];
    shoots.forEach((shoot, index) => {
      if (index < prunedTips) {
        ctx.fillStyle = "#d8bc81";
        ctx.beginPath();
        ctx.arc(shoot.x, shoot.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawLeaf(shoot.x, shoot.y, shoot.angle, "#b9d77d");
      }
    });
    ctx.restore();
  }

  function drawStone(x, y, size, color) {
    ctx.save();
    ctx.fillStyle = "rgba(27, 44, 34, .24)";
    ctx.beginPath();
    ctx.ellipse(x, y + size * 0.43, size * 1.05, size * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - size, y);
    ctx.quadraticCurveTo(x - size * 0.75, y - size * 0.9, x, y - size * 0.8);
    ctx.quadraticCurveTo(x + size * 0.95, y - size * 0.7, x + size, y);
    ctx.quadraticCurveTo(x + size * 0.5, y + size * 0.46, x - size * 0.55, y + size * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(237, 228, 185, .3)";
    ctx.beginPath();
    ctx.ellipse(x - size * 0.28, y - size * 0.34, size * 0.24, size * 0.1, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFloatingPebble(x, y, size) {
    drawStone(x, y, size, "#8d9179");
    drawStone(x + size * 1.2, y + size * 0.2, size * 0.56, "#aa9d7d");
  }

  function drawGrassTuft(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = "#b5ce78";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.quadraticCurveTo(-8, -8, -10, -13);
    ctx.moveTo(0, 1);
    ctx.quadraticCurveTo(-1, -10, 2, -16);
    ctx.moveTo(1, 1);
    ctx.quadraticCurveTo(9, -7, 11, -12);
    ctx.stroke();
    ctx.restore();
  }

  function drawGroundDetails(time) {
    for (let i = 0; i < 15; i += 1) {
      const x = ((i * 79 + time * 22) % (WIDTH + 30)) - 15;
      const height = 5 + (i % 3) * 2;
      ctx.strokeStyle = i % 2 ? "rgba(174, 202, 119, .56)" : "rgba(130, 171, 100, .66)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, FLOOR + 2);
      ctx.quadraticCurveTo(x - 3, FLOOR - height, x - 5, FLOOR - height - 2);
      ctx.moveTo(x + 2, FLOOR + 2);
      ctx.quadraticCurveTo(x + 5, FLOOR - height + 1, x + 7, FLOOR - height - 1);
      ctx.stroke();
    }
    drawStone(67, FLOOR + 1, 15, "#89917a");
    drawStone(889, FLOOR + 1, 19, "#8d947c");
    drawStone(917, FLOOR + 3, 9, "#a7a184");
  }

  function drawSwitches(time) {
    const nearby = state.mode === "running" ? findNearbySwitch() : null;
    const nodePrefix = state.level === 1 ? "R" : state.level === 3 ? "A" : "N";
    state.switches.forEach((gardenSwitch, index) => {
      const x = gardenSwitch.x;
      const active = gardenSwitch.active;
      const locked = state.empLockedSwitch === index && state.empLockTimer > 0;
      const warned = state.empTargetSwitch === index && state.empWarningTimer > 0;
      const pulse = (Math.sin(time * 5 + index * 1.7) + 1) / 2;
      if (active) {
        const radius = 40 + pulse * 12;
        const glow = ctx.createRadialGradient(x, FLOOR - 23, 2, x, FLOOR - 23, radius);
        glow.addColorStop(0, `rgba(214, 246, 145, ${0.28 + pulse * 0.18})`);
        glow.addColorStop(1, "rgba(214, 246, 145, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(x - radius, FLOOR - 23 - radius, radius * 2, radius * 2);
      }

      ctx.fillStyle = "#5b604a";
      ctx.fillRect(x - 20, FLOOR - 15, 40, 16);
      ctx.fillStyle = "#8b8061";
      ctx.fillRect(x - 15, FLOOR - 20, 30, 7);
      ctx.fillStyle = locked ? "#a9b5ff" : active ? "#bde879" : "#b47d59";
      ctx.shadowColor = locked || warned ? "#a9b5ff" : active ? "#bde879" : "transparent";
      ctx.shadowBlur = locked || warned ? 8 + pulse * 8 : active ? 9 + pulse * 7 : 0;
      ctx.beginPath();
      ctx.arc(x, FLOOR - 22, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = locked ? "#c4ccff" : "#d6c393";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, FLOOR - 24);
      ctx.lineTo(x + (active ? 6 : -6), FLOOR - 37);
      ctx.stroke();
      ctx.fillStyle = locked ? "#e0e5ff" : active ? "#e5f7ad" : "#d59e70";
      ctx.beginPath();
      ctx.arc(x + (active ? 6 : -6), FLOOR - 38, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      if (locked || warned || active) {
        ctx.strokeStyle = locked ? "#c2cbff" : warned ? "#d8d1ff" : "#d5f39d";
        ctx.lineWidth = locked ? 2.5 : active ? 1.8 : 1.5;
        ctx.beginPath();
        ctx.arc(x, FLOOR - 38, 13 + ((warned || active) ? Math.sin(time * 8 + index) * 2 : 0), 0, Math.PI * 2);
        ctx.stroke();
      }

      if (nearby !== gardenSwitch) {
        ctx.fillStyle = active ? "#dff7ac" : "#c2b69a";
        ctx.font = '7px "DM Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText(`${nodePrefix}${index + 1}`, x, FLOOR - 49);
      }

      if (nearby === gardenSwitch) {
        ctx.fillStyle = "rgba(16, 34, 26, .86)";
        ctx.fillRect(x - 54, FLOOR - 61, 108, 16);
        ctx.fillStyle = "#e3efda";
        ctx.font = '9px "DM Mono", monospace';
        ctx.textAlign = "center";
        const prompt = locked
          ? "EMP LOCK"
          : warned
            ? `EMP IN ${Math.ceil(state.empWarningTimer)}`
            : `E  ${getDeviceName()} ${index + 1} ${active ? "OFF" : "ON"}`;
        ctx.fillText(prompt, x, FLOOR - 50);
      }
    });

    if (state.switchMessageTimer > 0) {
      ctx.globalAlpha = Math.min(1, state.switchMessageTimer * 2);
      ctx.fillStyle = "rgba(17, 38, 29, .75)";
      ctx.fillRect(WIDTH / 2 - 130, 22, 260, 26);
      ctx.fillStyle = "#d8efa9";
      ctx.font = '10px "DM Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText(state.switchMessage, WIDTH / 2, 39);
      ctx.globalAlpha = 1;
    }
  }

  function drawPlayer(time) {
    if (!state.player) return;
    const player = state.player;
    if (state.invulnerable > 0 && Math.floor(state.invulnerable * 12) % 2 === 0) return;
    const x = player.x;
    const y = player.y;
    const running = player.moving && player.grounded;
    const run = running ? Math.sin(time * 15) * 2.5 : Math.sin(time * 2.5) * 0.8;
    const leafSway = Math.sin(time * (running ? 13 : 2.6)) * (running ? 0.12 : 0.055);
    const jumpHeight = Math.max(0, FLOOR - (y + player.height));
    ctx.save();
    ctx.translate(x + player.width / 2, y + player.height / 2);
    ctx.rotate(running ? Math.sin(time * 15) * 0.045 : player.grounded ? 0 : -player.vy / 10000);
    ctx.scale(player.facing, 1);

    ctx.fillStyle = "rgba(12, 25, 20, .22)";
    ctx.beginPath();
    ctx.ellipse(0, player.height / 2 + jumpHeight + 3, Math.max(13, 29 - jumpHeight * 0.12), 5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.rotate(leafSway);
    ctx.strokeStyle = "#745841";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 7);
    ctx.quadraticCurveTo(8, -9, -3, -19);
    ctx.quadraticCurveTo(-11, -27, -4, -35);
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(1, -8);
    ctx.quadraticCurveTo(13, -17, 15, -25);
    ctx.stroke();
    drawLeaf(-9, -22, -0.75, "#a9cf72");
    drawLeaf(-4, -35, 0.5, "#b8da7d");
    drawLeaf(13, -24, -0.1, "#83b76e");
    drawLeaf(5, -12, 0.8, "#a8cf72");
    ctx.restore();

    ctx.fillStyle = "#d77d59";
    ctx.beginPath();
    ctx.moveTo(-20, 9);
    ctx.lineTo(20, 9);
    ctx.lineTo(15, 25);
    ctx.quadraticCurveTo(0, 31, -15, 25);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#f0ac75";
    ctx.fillRect(-21, 7, 42, 5);
    ctx.fillStyle = "#a85c46";
    ctx.fillRect(-14, 17, 28, 2);

    ctx.fillStyle = "#e8d2a4";
    ctx.beginPath();
    ctx.arc(-6, 3 + run, 2, 0, Math.PI * 2);
    ctx.arc(6, 3 - run, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLeaf(x, y, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawObstacle(obstacle) {
    if (obstacle.type === "branchKnot") {
      drawBranchKnot(obstacle);
      return;
    }
    if (obstacle.type === "branchTangle") {
      drawBranchTangle(obstacle);
      return;
    }

    ctx.save();
    ctx.translate(obstacle.x + obstacle.size / 2, obstacle.y + obstacle.size / 2);
    ctx.rotate(obstacle.rotation);
    ctx.fillStyle = "#98745b";
    ctx.beginPath();
    const spikes = 8;
    for (let i = 0; i < spikes * 2; i += 1) {
      const angle = (i / (spikes * 2)) * Math.PI * 2;
      const radius = (i % 2 === 0 ? obstacle.size * 0.52 : obstacle.size * 0.39);
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#b08c67";
    ctx.beginPath();
    ctx.arc(-obstacle.size * 0.1, -obstacle.size * 0.1, obstacle.size * 0.19, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawBranchKnot(obstacle) {
    const size = obstacle.size;
    const growthScale = 0.58 + obstacle.growth * 0.42;
    const sway = Math.sin(obstacle.phase + state.elapsed * 3) * 0.035;
    ctx.save();
    ctx.translate(obstacle.x + size / 2, obstacle.y + size / 2);
    ctx.rotate(obstacle.rotation + sway);
    ctx.scale(growthScale, growthScale);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.fillStyle = "rgba(25, 34, 24, .38)";
    ctx.beginPath();
    ctx.ellipse(0, size * 0.36, size * 0.42, size * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#584332";
    ctx.lineWidth = size * 0.16;
    ctx.beginPath();
    ctx.moveTo(-size * 0.46, size * 0.27);
    ctx.bezierCurveTo(-size * 0.2, size * 0.13, -size * 0.34, -size * 0.1, -size * 0.3, -size * 0.58);
    ctx.moveTo(size * 0.44, size * 0.27);
    ctx.bezierCurveTo(size * 0.2, size * 0.12, size * 0.34, -size * 0.08, size * 0.31, -size * 0.55);
    ctx.stroke();

    ctx.strokeStyle = "#8c6544";
    ctx.lineWidth = size * 0.11;
    ctx.beginPath();
    ctx.moveTo(-size * 0.4, -size * 0.28);
    ctx.bezierCurveTo(-size * 0.18, -size * 0.06, size * 0.17, size * 0.2, size * 0.42, -size * 0.25);
    ctx.moveTo(size * 0.38, -size * 0.3);
    ctx.bezierCurveTo(size * 0.12, -size * 0.05, -size * 0.16, size * 0.18, -size * 0.42, -size * 0.22);
    ctx.stroke();

    ctx.strokeStyle = "rgba(218, 179, 120, .72)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-size * 0.4, -size * 0.28);
    ctx.bezierCurveTo(-size * 0.18, -size * 0.06, size * 0.17, size * 0.2, size * 0.42, -size * 0.25);
    ctx.stroke();

    ctx.fillStyle = "#b68b5f";
    for (let thorn = 0; thorn < 4; thorn += 1) {
      const thornX = (thorn - 1.5) * size * 0.17;
      const thornY = thorn % 2 === 0 ? -size * 0.08 : size * 0.08;
      const direction = thorn % 2 === 0 ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(thornX, thornY);
      ctx.lineTo(thornX + direction * 7, thornY - 9);
      ctx.lineTo(thornX + direction * 5, thornY + 2);
      ctx.closePath();
      ctx.fill();
    }

    drawLeaf(-size * 0.3, -size * 0.58, -0.65, "#a9cf72");
    drawLeaf(size * 0.31, -size * 0.55, 0.68, "#91bc69");
    drawLeaf(-size * 0.47, -size * 0.22, -0.9, "#b8d77d");
    drawLeaf(size * 0.47, -size * 0.25, 0.9, "#b8d77d");
    ctx.restore();
  }

  function drawBranchTangle(obstacle) {
    const size = obstacle.size;
    const growthScale = 0.46 + obstacle.growth * 0.54;
    const sway = Math.sin(obstacle.phase + state.elapsed * 3.8) * 0.055;
    ctx.save();
    ctx.translate(obstacle.x + size / 2, obstacle.y + size / 2);
    ctx.rotate(obstacle.rotation + sway);
    ctx.scale(growthScale, growthScale);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.fillStyle = "rgba(25, 34, 24, .42)";
    ctx.beginPath();
    ctx.ellipse(0, size * 0.38, size * 0.48, size * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#49392b";
    ctx.lineWidth = size * 0.13;
    ctx.beginPath();
    ctx.moveTo(-size * 0.43, size * 0.33);
    ctx.bezierCurveTo(-size * 0.17, size * 0.12, -size * 0.37, -size * 0.12, -size * 0.31, -size * 0.53);
    ctx.moveTo(size * 0.43, size * 0.33);
    ctx.bezierCurveTo(size * 0.17, size * 0.12, size * 0.37, -size * 0.12, size * 0.31, -size * 0.53);
    ctx.moveTo(-size * 0.47, -size * 0.3);
    ctx.bezierCurveTo(-size * 0.1, size * 0.1, size * 0.13, size * 0.14, size * 0.48, -size * 0.28);
    ctx.moveTo(size * 0.47, -size * 0.35);
    ctx.bezierCurveTo(size * 0.15, -size * 0.05, -size * 0.13, size * 0.1, -size * 0.47, -size * 0.21);
    ctx.stroke();

    ctx.strokeStyle = "#8c6544";
    ctx.lineWidth = size * 0.075;
    ctx.beginPath();
    ctx.moveTo(-size * 0.31, -size * 0.42);
    ctx.quadraticCurveTo(-size * 0.02, -size * 0.28, size * 0.38, -size * 0.5);
    ctx.moveTo(size * 0.31, -size * 0.42);
    ctx.quadraticCurveTo(size * 0.02, -size * 0.17, -size * 0.4, -size * 0.48);
    ctx.moveTo(-size * 0.4, size * 0.16);
    ctx.quadraticCurveTo(-size * 0.08, size * 0.02, size * 0.41, size * 0.22);
    ctx.stroke();

    ctx.fillStyle = "#b68b5f";
    [[-0.42, -0.3], [0.42, -0.32], [-0.39, 0.17], [0.4, 0.19], [-0.02, -0.1]].forEach(([x, y], index) => {
      const direction = index % 2 === 0 ? -1 : 1;
      ctx.beginPath();
      ctx.moveTo(x * size, y * size);
      ctx.lineTo(x * size + direction * 8, y * size - 11);
      ctx.lineTo(x * size + direction * 4, y * size + 2);
      ctx.closePath();
      ctx.fill();
    });

    drawLeaf(-size * 0.31, -size * 0.54, -0.65, "#a9cf72");
    drawLeaf(size * 0.31, -size * 0.54, 0.68, "#91bc69");
    drawLeaf(size * 0.39, -size * 0.5, 0.9, "#b8d77d");
    drawLeaf(-size * 0.4, -size * 0.48, -0.9, "#b8d77d");
    ctx.restore();
  }

  function drawDew(drop, time) {
    const bob = Math.sin(drop.phase + time) * 4;
    const y = drop.y + bob;
    ctx.save();
    ctx.shadowColor = "#c8f287";
    ctx.shadowBlur = 20;
    ctx.fillStyle = "rgba(198, 242, 135, .23)";
    ctx.beginPath();
    ctx.arc(drop.x, y, drop.radius * 1.65, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#d6f5a1";
    ctx.beginPath();
    ctx.arc(drop.x, y, drop.radius * 0.67, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2ffd4";
    ctx.beginPath();
    ctx.arc(drop.x - 3, y - 3, drop.radius * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawParticles() {
    state.particles.forEach((particle) => {
      ctx.globalAlpha = Math.max(0, particle.life / particle.maxLife);
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function render(time) {
    drawBackground(time);
    drawEmpShockwaves();
    drawJoltEffects(time);
    drawSwitches(time);
    state.dew.forEach((drop) => drawDew(drop, time));
    state.obstacles.forEach(drawObstacle);
    drawPlayer(time);
    drawParticles();
    updateInteractButton();
    updateCanopyHud();
    updateRunHud();
    updateEmpNotice();
    joltNotice.hidden = state.mode !== "running" || state.joltTimer <= 0;
    jumpButton.hidden = state.mode !== "running";
    if (state.mode === "title") drawDemoDew(time);
  }

  function drawDemoDew(time) {
    const x = 430 + Math.sin(time * 0.7) * 22;
    const y = 330 + Math.sin(time * 1.4) * 7;
    drawDew({ x, y, radius: 11, phase: time }, time);
  }

  let lastRenderedMode = null;

  function frame(timestamp) {
    const dt = state.previousTime ? Math.max(0, Math.min((timestamp - state.previousTime) / 1000, 0.04)) : 0;
    state.previousTime = timestamp;
    if (state.mode !== "paused") state.renderTime = timestamp / 1000;
    update(dt);
    if (state.mode !== "paused" || lastRenderedMode !== "paused") {
      render(state.renderTime);
    }
    lastRenderedMode = state.mode;
    requestAnimationFrame(frame);
  }

  levelToggleButton.addEventListener("click", toggleLevel);
  playButton.addEventListener("click", startSelectedLevel);
  instructionsButton.addEventListener("click", openInstructions);
  instructionsBackButton.addEventListener("click", returnToMainMenu);
  menuSoundToggle.addEventListener("click", toggleGameSound);
  exitButton.addEventListener("click", showGoodbye);
  goodbyeMenuButton.addEventListener("click", returnToMainMenu);
  pauseButton.addEventListener("click", togglePause);
  resumeButton.addEventListener("click", togglePause);
  restartButton.addEventListener("click", resetGame);
  gyroToggle.addEventListener("click", toggleGyroscope);
  interactButton.addEventListener("click", interactWithSwitch);
  jumpButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    jump();
  });
  stabilizeButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    state.touchStabilizing = true;
  });
  window.addEventListener("pointerup", () => {
    state.touchStabilizing = false;
  });
  window.addEventListener("pointercancel", () => {
    state.touchStabilizing = false;
  });
  soundToggle.addEventListener("click", toggleGameSound);

  window.addEventListener("keydown", (event) => {
    const code = event.code;
    if ((code === "Enter" || code === "Space") && event.target instanceof HTMLButtonElement) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(code)) event.preventDefault();
    if (state.mode === "running" && ["KeyJ", "KeyL", "KeyK"].includes(code)) event.preventDefault();
    if (code === "Escape" &&
      ((state.mode === "title" && state.menuView === "instructions") || state.mode === "goodbye")) {
      returnToMainMenu();
      return;
    }
    if (code === "KeyP") {
      if (!event.repeat) togglePause();
      return;
    }
    if (code === "KeyK" && state.mode === "running" && !event.repeat) {
      pruneCanopy();
      return;
    }
    if (code === "KeyE" && state.mode === "running" && !event.repeat) {
      event.preventDefault();
      interactWithSwitch();
      return;
    }
    if (code === "KeyR" && !event.repeat &&
      ["running", "paused", "gameover"].includes(state.mode)) {
      resetGame();
      return;
    }
    if ((code === "Enter" || code === "Space") && !event.repeat &&
      (state.mode === "title" || state.mode === "gameover" || state.mode === "levelcomplete")) {
      startSelectedLevel();
      return;
    }
    if ((code === "ArrowUp" || code === "Space" || code === "KeyW") && !event.repeat) jump();
    keys.add(code);
  });

  window.addEventListener("keyup", (event) => keys.delete(event.code));
  window.addEventListener("blur", () => {
    keys.clear();
    state.tilt = 0;
    state.gammaNeutral = null;
    state.touchStabilizing = false;
  });

  makeScenery();
  requestAnimationFrame(frame);
})();