// 3D Space Typing Defense Game
class SpaceTypingGame {
  constructor() {
    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.playerShip = null;
    this.enemies = [];
    this.lasers = [];
    this.stars = [];
    this.particles = [];

    // Texture loader for 2D sprites
    this.textureLoader = new THREE.TextureLoader();
    this.playerShipTexture = null;
    this.enemyShipTexture = null;

    // Game state
    this.gameState = "menu"; // 'menu', 'playing', 'gameOver'
    this.currentWave = 1;
    this.score = 0;
    this.killCount = 0;
    this.lifelines = 3;
    this.typedWord = "";
    this.totalWordsTyped = 0;
    this.correctWordsTyped = 0;

    // Wave configuration
    this.enemiesPerWave = 3;
    this.waveDelay = 3000;
    this.enemySpeed = 0.01;
    this.enemySpawnTimer = 0;
    this.nextWaveTimer = 0;
    this.currentWaveEnemies = 0;
    this.waveComplete = false;

    // Word bank for enemies
    this.wordBank = [
      // Easy words (Wave 1-2)
      "cat",
      "dog",
      "sun",
      "run",
      "jump",
      "book",
      "tree",
      "fish",
      "bird",
      "star",
      "fire",
      "moon",
      "rock",
      "wind",
      "rain",
      "snow",
      "ice",
      "sea",
      "sky",
      "car",

      // Medium words (Wave 3-5)
      "house",
      "water",
      "light",
      "music",
      "dance",
      "happy",
      "smile",
      "dream",
      "magic",
      "power",
      "brave",
      "quick",
      "smart",
      "strong",
      "sweet",
      "clear",
      "bright",
      "fresh",
      "green",
      "blue",

      // Hard words (Wave 6-8)
      "computer",
      "keyboard",
      "monster",
      "victory",
      "adventure",
      "lightning",
      "thunder",
      "rainbow",
      "elephant",
      "butterfly",
      "mountain",
      "universe",
      "galactic",
      "asteroid",
      "spaceship",
      "planet",

      // Expert words (Wave 9+)
      "extraordinary",
      "magnificent",
      "spectacular",
      "fascinating",
      "unbelievable",
      "incredible",
      "revolutionary",
      "interstellar",
      "constellation",
      "acceleration",
      "gravitational",
      "dimensional",
    ];

    this.init();
  }

  init() {
    this.setupScene();
    this.setupLights();
    this.loadSpaceshipTextures();
    this.setupStarfield();
    this.setupEventListeners();
    this.animate();
  }

  loadSpaceshipTextures() {
    // Load player ship texture
    this.textureLoader.load("player_ship.svg", (texture) => {
      this.playerShipTexture = texture;
      this.setupPlayer();
    });

    // Load enemy ship texture
    this.textureLoader.load("enemy_ship.svg", (texture) => {
      this.enemyShipTexture = texture;
    });
  }

  setupScene() {
    // Create scene
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x000033, 50, 200);

    // Create camera with better positioning for tablet landscape
    this.camera = new THREE.PerspectiveCamera(75, 900 / 700, 0.1, 1000);
    this.camera.position.set(0, 2, 12);
    this.camera.lookAt(0, -2, 0);

    // Create renderer
    const canvas = document.getElementById("gameCanvas");
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setSize(900, 700);
    this.renderer.setClearColor(0x000011, 1);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }

  setupLights() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0x404040, 0.3);
    this.scene.add(ambientLight);

    // Directional light
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(0, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    this.scene.add(directionalLight);

    // Point light for dramatic effect
    const pointLight = new THREE.PointLight(0x00ffff, 0.5, 30);
    pointLight.position.set(0, 0, 10);
    this.scene.add(pointLight);
  }

  setupPlayer() {
    // Only create player ship if texture is loaded
    if (!this.playerShipTexture) return;

    // Create player spaceship using 2D sprite
    const playerMaterial = new THREE.SpriteMaterial({
      map: this.playerShipTexture,
      transparent: true,
    });

    this.playerShip = new THREE.Sprite(playerMaterial);
    this.playerShip.scale.set(3, 3, 1); // Make it visible and appropriately sized
    this.playerShip.position.set(0, -7, 0); // Touching the bottom of screen

    this.scene.add(this.playerShip);
  }

  setupStarfield() {
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 1000;
    const positions = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 100; // x
      positions[i + 1] = (Math.random() - 0.5) * 100; // y
      positions[i + 2] = (Math.random() - 0.5) * 100; // z
    }

    starGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.1,
      transparent: true,
      opacity: 0.8,
    });

    const stars = new THREE.Points(starGeometry, starMaterial);
    this.scene.add(stars);
    this.stars = stars;
  }

  createEnemy() {
    // Don't create enemy if texture isn't loaded yet
    if (!this.enemyShipTexture) {
      setTimeout(() => this.createEnemy(), 100); // Retry in 100ms
      return;
    }

    // Create enemy spaceship using 2D sprite
    const enemyMaterial = new THREE.SpriteMaterial({
      map: this.enemyShipTexture,
      transparent: true,
    });

    const enemy = new THREE.Sprite(enemyMaterial);
    enemy.scale.set(2, 2, 1); // Slightly smaller than player

    // Random spawn position - more centered for mobile
    enemy.position.set(
      (Math.random() - 0.5) * 6, // x: -3 to 3 (reduced range for mobile)
      8, // y: top of screen (adjusted)
      (Math.random() - 0.5) * 2 // z: slight depth variation
    );

    // Assign word to enemy
    const wordOptions = this.getWordsForWave(this.currentWave);
    enemy.userData.word =
      wordOptions[Math.floor(Math.random() * wordOptions.length)];
    enemy.userData.speed = this.enemySpeed + (this.currentWave - 1) * 0.005;

    // Create text sprite for the word
    this.createWordSprite(enemy);

    this.scene.add(enemy);
    this.enemies.push(enemy);
    this.currentWaveEnemies++;
  }

  createWordSprite(enemy) {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    canvas.width = 60; // Even smaller canvas size
    canvas.height = 12; // Even smaller canvas height

    // Style the text - very small font for mobile
    context.font = "10px Arial"; // Even smaller font size
    context.fillStyle = "#ffffff";
    context.strokeStyle = "#000000";
    context.lineWidth = 1; // Thinner outline
    context.textAlign = "center";
    context.textBaseline = "middle";

    // No background rectangle - transparent background for clarity

    // Draw text with thin black outline for contrast
    context.strokeStyle = "#000000";
    context.lineWidth = 1;
    context.strokeText(enemy.userData.word, 30, 6);

    // Draw bright white text on top
    context.fillStyle = "#ffffff";
    context.fillText(enemy.userData.word, 30, 6);

    // Create texture and material
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
    });
    const sprite = new THREE.Sprite(spriteMaterial);

    sprite.scale.set(4, 1, 1); // Smaller scale for clearer text
    sprite.position.set(0, 1.5, 0.1); // Positioned closer above enemy

    enemy.add(sprite);
    enemy.userData.sprite = sprite;

    // Add a small connecting line to show word-spaceship association
    this.createConnectionLine(enemy);
  }

  createConnectionLine(enemy) {
    // Create a thin line connecting the word to the spaceship
    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array([
      0,
      0.8,
      0, // Start just above spaceship
      0,
      1.2,
      0, // End just below word
    ]);
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );

    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x00ff00,
      transparent: true,
      opacity: 0.6,
    });

    const line = new THREE.Line(lineGeometry, lineMaterial);
    enemy.add(line);
  }

  getWordsForWave(wave) {
    if (wave <= 2) return this.wordBank.slice(0, 20); // Easy words
    if (wave <= 5) return this.wordBank.slice(20, 40); // Medium words
    if (wave <= 8) return this.wordBank.slice(40, 56); // Hard words
    return this.wordBank.slice(56); // Expert words
  }

  createLaser(startPos, targetPos) {
    const laserGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1, 8);
    const laserMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      emissive: 0x004444,
    });

    const laser = new THREE.Mesh(laserGeometry, laserMaterial);
    laser.position.copy(startPos);

    // Calculate direction
    const direction = new THREE.Vector3()
      .subVectors(targetPos, startPos)
      .normalize();
    laser.userData.direction = direction;
    laser.userData.speed = 0.5;
    laser.userData.target = targetPos.clone();

    // Orient laser towards target
    laser.lookAt(targetPos);
    laser.rotateX(Math.PI / 2);

    this.scene.add(laser);
    this.lasers.push(laser);
  }

  createExplosion(position) {
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
      const particleGeometry = new THREE.SphereGeometry(0.1, 4, 4);
      const particleMaterial = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? 0xff4444 : 0xffaa00,
      });

      const particle = new THREE.Mesh(particleGeometry, particleMaterial);
      particle.position.copy(position);

      // Random velocity
      particle.userData.velocity = new THREE.Vector3(
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2,
        (Math.random() - 0.5) * 0.2
      );

      particle.userData.life = 1.0;
      particle.userData.decay = 0.02;

      this.scene.add(particle);
      this.particles.push(particle);
    }
  }

  setupEventListeners() {
    // Keyboard input
    document.addEventListener("keydown", (event) => {
      if (this.gameState !== "playing") return;

      if (event.key === "Backspace") {
        this.typedWord = this.typedWord.slice(0, -1);
      } else if (event.key === "Enter" || event.key === " ") {
        this.checkTypedWord();
      } else if (event.key.length === 1 && /[a-zA-Z]/.test(event.key)) {
        this.typedWord += event.key.toLowerCase();
      }

      this.updateTypedWordDisplay();
    });

    // Window resize
    window.addEventListener("resize", () => {
      // Maintain tablet aspect ratio
      const aspectRatio = 900 / 700;
      this.camera.aspect = aspectRatio;
      this.camera.updateProjectionMatrix();

      // Keep the canvas size consistent
      this.renderer.setSize(900, 700);
    });
  }

  checkTypedWord() {
    if (this.typedWord.length === 0) return;

    this.totalWordsTyped++;
    let wordFound = false;

    // Check if typed word matches any enemy word
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      if (enemy.userData.word === this.typedWord) {
        // Hit! Destroy enemy
        this.shootEnemy(enemy, i);
        wordFound = true;
        this.correctWordsTyped++;
        break;
      }
    }

    if (!wordFound) {
      // Wrong word - lose lifeline
      this.loseLifeline();
    }

    this.typedWord = "";
    this.updateTypedWordDisplay();
  }

  shootEnemy(enemy, index) {
    // Create laser
    this.createLaser(this.playerShip.position.clone(), enemy.position.clone());

    // Create explosion
    this.createExplosion(enemy.position);

    // Update score
    this.score += 100 * this.currentWave;
    this.killCount++;

    // Chance to regain lifeline
    if (Math.random() < 0.1 && this.lifelines < 3) {
      this.lifelines++;
    }

    // Remove enemy
    this.scene.remove(enemy);
    this.enemies.splice(index, 1);

    this.updateUI();
  }

  loseLifeline() {
    this.lifelines--;
    this.updateUI();

    if (this.lifelines <= 0) {
      this.gameOver();
    }
  }

  updateEnemies() {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const enemy = this.enemies[i];
      enemy.position.y -= enemy.userData.speed;

      // Check if enemy reached player (adjusted for new player position)
      if (enemy.position.y < -7) {
        this.loseLifeline();
        this.scene.remove(enemy);
        this.enemies.splice(i, 1);
      }
    }
  }

  updateLasers() {
    for (let i = this.lasers.length - 1; i >= 0; i--) {
      const laser = this.lasers[i];
      laser.position.add(
        laser.userData.direction.clone().multiplyScalar(laser.userData.speed)
      );

      // Remove laser if it's too far
      if (laser.position.distanceTo(this.playerShip.position) > 20) {
        this.scene.remove(laser);
        this.lasers.splice(i, 1);
      }
    }
  }

  updateParticles() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const particle = this.particles[i];

      // Update position
      particle.position.add(particle.userData.velocity);

      // Update life
      particle.userData.life -= particle.userData.decay;
      particle.material.opacity = particle.userData.life;

      // Remove dead particles
      if (particle.userData.life <= 0) {
        this.scene.remove(particle);
        this.particles.splice(i, 1);
      }
    }
  }

  updateWaveSystem() {
    if (this.gameState !== "playing") return;

    // Spawn enemies
    this.enemySpawnTimer += 16; // Assuming 60fps
    if (
      this.enemySpawnTimer > 1000 &&
      this.currentWaveEnemies < this.enemiesPerWave
    ) {
      this.createEnemy();
      this.enemySpawnTimer = 0;
    }

    // Check if wave is complete
    if (
      this.currentWaveEnemies >= this.enemiesPerWave &&
      this.enemies.length === 0
    ) {
      if (!this.waveComplete) {
        this.waveComplete = true;
        this.nextWaveTimer = 0;
      }
    }

    // Start next wave
    if (this.waveComplete) {
      this.nextWaveTimer += 16;
      if (this.nextWaveTimer > this.waveDelay) {
        this.startNextWave();
      }
    }
  }

  startNextWave() {
    this.currentWave++;
    this.enemiesPerWave += 2;
    this.currentWaveEnemies = 0;
    this.waveComplete = false;
    this.enemySpawnTimer = 0;
    this.updateUI();
  }

  updateTypedWordDisplay() {
    document.getElementById("typedText").textContent = this.typedWord;
  }

  updateUI() {
    document.getElementById("waveCount").textContent = this.currentWave;
    document.getElementById("score").textContent = this.score;
    document.getElementById("killCount").textContent = this.killCount;

    // Update lifelines display
    const lifelinesDisplay =
      "❤️".repeat(this.lifelines) + "🖤".repeat(3 - this.lifelines);
    document.getElementById("lifelines").textContent = lifelinesDisplay;
  }

  gameOver() {
    this.gameState = "gameOver";

    // Calculate accuracy
    const accuracy =
      this.totalWordsTyped > 0
        ? Math.round((this.correctWordsTyped / this.totalWordsTyped) * 100)
        : 0;

    // Update game over screen
    document.getElementById("finalWave").textContent = this.currentWave;
    document.getElementById("finalKills").textContent = this.killCount;
    document.getElementById("finalAccuracy").textContent = accuracy;
    document.getElementById("finalScore").textContent = this.score;

    // Show game over screen
    document.getElementById("gameOver").style.display = "block";
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    if (this.gameState === "playing") {
      this.updateEnemies();
      this.updateLasers();
      this.updateParticles();
      this.updateWaveSystem();

      // Animate player ship (gentle bobbing and slight rotation)
      if (this.playerShip) {
        this.playerShip.position.y = -7 + Math.sin(Date.now() * 0.002) * 0.1;
        this.playerShip.rotation.z = Math.sin(Date.now() * 0.001) * 0.05;
      }

      // Animate enemy ships (slight wobble)
      this.enemies.forEach((enemy) => {
        enemy.rotation.z =
          Math.sin(Date.now() * 0.003 + enemy.position.x) * 0.03;
      });
    }

    this.renderer.render(this.scene, this.camera);
  }
}

// Global game instance
let game;

// Game control functions
function startGame() {
  document.getElementById("instructions").style.display = "none";

  if (!game) {
    game = new SpaceTypingGame();
  }

  game.gameState = "playing";
  game.updateUI();
}

function restartGame() {
  // Reset game state
  game.gameState = "playing";
  game.currentWave = 1;
  game.score = 0;
  game.killCount = 0;
  game.lifelines = 3;
  game.typedWord = "";
  game.totalWordsTyped = 0;
  game.correctWordsTyped = 0;
  game.enemiesPerWave = 3;
  game.currentWaveEnemies = 0;
  game.waveComplete = false;
  game.enemySpawnTimer = 0;
  game.nextWaveTimer = 0;

  // Clear existing enemies, lasers, and particles
  game.enemies.forEach((enemy) => game.scene.remove(enemy));
  game.enemies = [];

  game.lasers.forEach((laser) => game.scene.remove(laser));
  game.lasers = [];

  game.particles.forEach((particle) => game.scene.remove(particle));
  game.particles = [];

  // Hide game over screen
  document.getElementById("gameOver").style.display = "none";

  // Update UI
  game.updateUI();
  game.updateTypedWordDisplay();
}

function backToMenu() {
  window.location.href = "index.html";
}

// Initialize game when page loads
window.addEventListener("load", () => {
  // Start game immediately
  startGame();
});
