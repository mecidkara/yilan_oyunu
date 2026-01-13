const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Değişkenler
let box = 20;
let score = 0;
let coins = parseInt(localStorage.getItem("snakeCoins")) || 0;
let snakeColor = localStorage.getItem("snakeColor") || "lime";
let unlockedSkins = JSON.parse(localStorage.getItem("unlockedSkins")) || ["lime"];
let snake, food, d, gameInterval;

// İlk bakiye gösterimi
document.getElementById("balance").innerText = coins;

function showMenu() {
    document.getElementById("menu").style.display = "block";
    document.getElementById("market").style.display = "none";
    document.getElementById("game-ui").style.display = "none";
    document.getElementById("balance").innerText = coins;
}

function showMarket() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("market").style.display = "block";
}

function selectSkin(color, price) {
    if (unlockedSkins.includes(color)) {
        snakeColor = color;
        localStorage.setItem("snakeColor", color);
        alert("Kostüm kuşanıldı!");
        showMenu();
    } else {
        if (coins >= price) {
            coins -= price;
            unlockedSkins.push(color);
            snakeColor = color;
            localStorage.setItem("snakeCoins", coins);
            localStorage.setItem("unlockedSkins", JSON.stringify(unlockedSkins));
            localStorage.setItem("snakeColor", color);
            alert("Satın alındı!");
            showMenu();
        } else {
            alert("Yeterli altının yok!");
        }
    }
}

function startGame() {
    document.getElementById("menu").style.display = "none";
    document.getElementById("game-ui").style.display = "block";
    snake = [{ x: 10 * box, y: 10 * box }];
    score = 0;
    d = undefined;
    food = createFood();
    if(gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(draw, 100);
}

document.addEventListener("keydown", (e) => {
    if(e.keyCode == 37 && d != "RIGHT") d = "LEFT";
    else if(e.keyCode == 38 && d != "DOWN") d = "UP";
    else if(e.keyCode == 39 && d != "LEFT") d = "RIGHT";
    else if(e.keyCode == 40 && d != "UP") d = "DOWN";
});

function createFood() {
    let newFood;
    while (true) {
        newFood = { x: Math.floor(Math.random() * 19) * box, y: Math.floor(Math.random() * 19) * box };
        if (!snake.some(s => s.x === newFood.x && s.y === newFood.y)) return newFood;
    }
}

function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    snake.forEach((s, i) => {
        ctx.fillStyle = (i === 0) ? "white" : snakeColor;
        ctx.fillRect(s.x, s.y, box, box);
    });

    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    let headX = snake[0].x;
    let headY = snake[0].y;

    if(d === "LEFT") headX -= box;
    if(d === "UP") headY -= box;
    if(d === "RIGHT") headX += box;
    if(d === "DOWN") headY += box;

    if(headX === food.x && headY === food.y) {
        score++;
        coins += 5;
        document.getElementById("score").innerText = "Skor: " + score;
        food = createFood();
    } else {
        snake.pop();
    }

    let newHead = { x: headX, y: headY };

    if(headX < 0 || headY < 0 || headX >= canvas.width || headY >= canvas.height || snake.some(s => s.x === headX && s.y === headY)) {
        clearInterval(gameInterval);
        localStorage.setItem("snakeCoins", coins);
        alert("Oyun Bitti! Toplam Altın: " + coins);
        showMenu();
        return;
    }
    snake.unshift(newHead);
}