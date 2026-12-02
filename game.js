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
  const pauseIndicator = document.getElementById("pause-indicator");
  const scoreDisplay = document.getElementById("score");
  const bestDisplay = document.getElementById("best-score");
  const soundToggle = document.getElementById("sound-toggle");
  const soundLabel = document.getElementById("sound-label");

  const WIDTH = canvas.width;
  const HEIGHT = canvas.height;
  const FLOOR = 447;
  const GRAVITY = 1550;
  const keys = new Set();
  const state = {
    mode: "title",
    score: 0,
    best: loadBest(),
    elapsed: 0,
    spawnClock: 0,
    invulnerable: 0,
    sound: false,
    audio: null,
    previousTime: 0,
    player: null,
    obstacles: [],
    dew: [],
    particles: [],
    scenery: []
  };
  bestDisplay.textContent = formatScore(state.best);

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
    state.score = 0;
    state.elapsed = 0;
    state.spawnClock = 0.8;
    state.invulnerable = 0;
    state.obstacles = [];
    state.dew = [];
    state.particles = [];
    state.player = { x: 142, y: FLOOR - 52, vy: 0, width: 43, height: 52, grounded: true };
    scoreDisplay.textContent = formatScore(0);
    state.mode = "running";
    screen.classList.add("is-hidden");
    pauseIndicator.hidden = true;
    playButton.blur();
    playTone(520, 0.07);
  }

  function showGameOver() {
    state.mode = "gameover";
    screenKicker.textContent = "A LOVELY LITTLE RUN";
    screenTitle.innerHTML = `Grove<br><span>resting.</span>`;
    screenCopy.innerHTML = `You gathered <strong>${formatScore(state.score)}</strong> dew drops.<br>Every little bit of growing counts.`;
    screenNote.textContent = "YOUR GROVE WILL BE RIGHT HERE.";
    playButton.innerHTML = `GROW AGAIN <span aria-hidden="true">↗</span>`;
    screen.classList.remove("is-hidden");
    pauseIndicator.hidden = true;
    if (state.score > state.best) {
      state.best = state.score;
      bestDisplay.textContent = formatScore(state.best);
      saveBest();
    }
    playTone(190, 0.18);
  }

  function togglePause() {
    if (state.mode === "running") {
      state.mode = "paused";
      pauseIndicator.hidden = false;
      keys.clear();
    } else if (state.mode === "paused") {
      state.mode = "running";
      pauseIndicator.hidden = true;
      state.previousTime = performance.now();
    }
  }

  function playTone(frequency, duration) {
    if (!state.sound) return;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      state.audio = state.audio || new AudioContext();
      if (state.audio.state === "suspended") state.audio.resume();
      const oscillator = state.audio.createOscillator();
      const gain = state.audio.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.06, state.audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, state.audio.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(state.audio.destination);
      oscillator.start();
      oscillator.stop(state.audio.currentTime + duration);
    } catch (error) {
      console.warn("Sound effects could not be played.", error);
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
    const speed = 280 + Math.min(state.elapsed * 7, 150);
    if (Math.random() < 0.68) {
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
    state.invulnerable = Math.max(0, state.invulnerable - dt);
    state.spawnClock -= dt;
    if (state.spawnClock <= 0) {
      spawnThings();
      state.spawnClock = Math.max(0.66, 1.45 - state.elapsed * 0.008) + Math.random() * 0.5;
    }

    const player = state.player;
    const movingLeft = keys.has("ArrowLeft") || keys.has("KeyA");
    const movingRight = keys.has("ArrowRight") || keys.has("KeyD");
    if (movingLeft) player.x -= 330 * dt;
    if (movingRight) player.x += 330 * dt;
    player.x = Math.max(28, Math.min(WIDTH - player.width - 26, player.x));
    player.vy += GRAVITY * dt;
    player.y += player.vy * dt;
    if (player.y + player.height >= FLOOR) {
      player.y = FLOOR - player.height;
      player.vy = 0;
      player.grounded = true;
    }

    const playerBox = { x: player.x + 5, y: player.y + 4, width: player.width - 10, height: player.height - 4 };
    let hitObstacle = false;
    state.obstacles = state.obstacles.filter((obstacle) => {
      obstacle.x -= obstacle.speed * dt;
      obstacle.rotation += obstacle.spin * dt;
      const box = { x: obstacle.x + 5, y: obstacle.y + 5, width: obstacle.size - 10, height: obstacle.size - 6 };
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
    sky.addColorStop(0, "#183a35");
    sky.addColorStop(0.58, "#31564a");
    sky.addColorStop(1, "#243f35");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    const glow = ctx.createRadialGradient(690, 128, 10, 690, 128, 260);
    glow.addColorStop(0, "rgba(201, 231, 139, .19)");
    glow.addColorStop(1, "rgba(201, 231, 139, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(380, 0, 580, 390);

    ctx.fillStyle = "rgba(203, 229, 174, .74)";
    ctx.beginPath();
    ctx.arc(700, 112, 31, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(238, 246, 207, .52)";
    ctx.beginPath();
    ctx.arc(689, 103, 8, 0, Math.PI * 2);
    ctx.fill();

    state.scenery.forEach((star) => {
      const opacity = 0.18 + (Math.sin(time * 1.2 + star.phase) + 1) * 0.18;
      ctx.fillStyle = `rgba(222, 239, 192, ${opacity})`;
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();
    });

    drawHill("#284a3e", 344, 36, 0.004, time * 10);
    drawHill("#203e34", 391, 48, 0.006, -time * 15);

    ctx.fillStyle = "rgba(207, 238, 184, .045)";
    for (let x = 0; x < WIDTH; x += 48) {
      ctx.fillRect(x, 0, 1, FLOOR);
    }
    ctx.fillStyle = "rgba(207, 238, 184, .035)";
    for (let y = 44; y < FLOOR; y += 44) {
      ctx.fillRect(0, y, WIDTH, 1);
    }

    const ground = ctx.createLinearGradient(0, FLOOR, 0, HEIGHT);
    ground.addColorStop(0, "#38553a");
    ground.addColorStop(1, "#20372e");
    ctx.fillStyle = ground;
    ctx.fillRect(0, FLOOR, WIDTH, HEIGHT - FLOOR);
    ctx.fillStyle = "#81995a";
    ctx.fillRect(0, FLOOR, WIDTH, 3);
    ctx.fillStyle = "rgba(202, 233, 142, .36)";
    for (let x = 0; x < WIDTH; x += 29) {
      const offset = (time * 42) % 29;
      ctx.fillRect((x - offset + WIDTH) % WIDTH, FLOOR + 18 + (x % 3) * 10, 10, 2);
    }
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

  function drawPlayer(time) {
    if (!state.player) return;
    const player = state.player;
    if (state.invulnerable > 0 && Math.floor(state.invulnerable * 12) % 2 === 0) return;
    const x = player.x;
    const y = player.y;
    const run = state.mode === "running" ? Math.sin(time * 13) * 2.5 : 0;
    ctx.save();
    ctx.translate(x + player.width / 2, y + player.height / 2);

    ctx.fillStyle = "rgba(12, 25, 20, .22)";
    ctx.beginPath();
    ctx.ellipse(0, player.height / 2 + 3, 29, 6, 0, 0, Math.PI * 2);
    ctx.fill();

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
    state.dew.forEach((drop) => drawDew(drop, time));
    state.obstacles.forEach(drawObstacle);
    drawPlayer(time);
    drawParticles();
    if (state.mode === "title") drawDemoDew(time);
  }

  function drawDemoDew(time) {
    const x = 430 + Math.sin(time * 0.7) * 22;
    const y = 330 + Math.sin(time * 1.4) * 7;
    drawDew({ x, y, radius: 11, phase: time }, time);
  }

  function frame(timestamp) {
    const dt = state.previousTime ? Math.min((timestamp - state.previousTime) / 1000, 0.04) : 0;
    state.previousTime = timestamp;
    update(dt);
    render(timestamp / 1000);
    requestAnimationFrame(frame);
  }

  playButton.addEventListener("click", resetGame);
  soundToggle.addEventListener("click", () => {
    state.sound = !state.sound;
    soundToggle.setAttribute("aria-pressed", String(state.sound));
    soundLabel.textContent = state.sound ? "SOUND ON" : "SOUND OFF";
    if (state.sound) playTone(520, 0.07);
  });

  window.addEventListener("keydown", (event) => {
    const code = event.code;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(code)) event.preventDefault();
    if (code === "KeyP" && (state.mode === "running" || state.mode === "paused")) {
      togglePause();
      return;
    }
    if ((code === "Enter" || code === "Space") && (state.mode === "title" || state.mode === "gameover")) {
      resetGame();
      return;
    }
    if ((code === "ArrowUp" || code === "Space" || code === "KeyW") &&
        state.mode === "running" && state.player.grounded && !event.repeat) {
      state.player.vy = -640;
      state.player.grounded = false;
      addParticle(state.player.x + state.player.width / 2, FLOOR - 5, "#c6e6a1", 5, 65);
      playTone(430, 0.06);
    }
    keys.add(code);
  });

  window.addEventListener("keyup", (event) => keys.delete(event.code));
  window.addEventListener("blur", () => keys.clear());

  makeScenery();
  requestAnimationFrame(frame);
})();