let gameArea = document.getElementById("gameArea");
let player = document.getElementById("player");
let scoreEl = document.getElementById("score");
let speedEl = document.getElementById("speed");

let playerX = 130;
let score = 0;
let speed = 5;

let enemies = [];

// MOVE PLAYER
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && playerX > 0) {
        playerX -= 15;
    }
    if (e.key === "ArrowRight" && playerX < 260) {
        playerX += 15;
    }
    player.style.left = playerX + "px";
});

// CREATE ENEMY CAR
function createEnemy() {
    let enemy = document.createElement("div");
    enemy.classList.add("enemy");

    enemy.style.left = Math.floor(Math.random() * 260) + "px";
    enemy.style.top = "-100px";

    gameArea.appendChild(enemy);
    enemies.push(enemy);
}

// GAME LOOP
function updateGame() {
    enemies.forEach((enemy, index) => {
        let top = parseInt(enemy.style.top);
        enemy.style.top = top + speed + "px";

        // Collision
        if (
            top > 420 &&
            parseInt(enemy.style.left) < playerX + 40 &&
            parseInt(enemy.style.left) + 40 > playerX
        ) {
            alert("💥 GAME OVER! Score: " + score);
            location.reload();
        }

        // Remove enemy
        if (top > 500) {
            enemy.remove();
            enemies.splice(index, 1);
            score++;
            scoreEl.innerText = score;

            if (score % 5 === 0) {
                speed++;
                speedEl.innerText = speed;
            }
        }
    });

    requestAnimationFrame(updateGame);
}

// SPAWN ENEMIES
setInterval(createEnemy, 1200);

// START GAME LOOP
updateGame();