const game = document.getElementById("game");

const scoreText = document.getElementById("score");

const gameover = document.getElementById("gameover");

let score = 0;

let tower = [];

let current = null;

let direction = 1;

let speed = 3;

const GAME_WIDTH = 450;

const BLOCK_HEIGHT = 35;

const BASE_Y = 100;

const colors = [
"#ef4444",
"#3b82f6",
"#22c55e",
"#facc15",
"#ec4899",
"#8b5cf6",
"#f97316",
"#06b6d4"
];

/* BASE */

const base = document.createElement("div");

base.className = "platform";

base.style.width = "180px";

base.style.bottom = BASE_Y + "px";

game.appendChild(base);

tower.push({
    x:135,
    width:180,
    y:BASE_Y,
    el:base
});

/* CREATE BLOCK */

function createBlock(){

    const last = tower[tower.length - 1];

    const block = document.createElement("div");

    block.className = "block";

    block.width = last.width;

    block.x = 0;

    block.y = last.y + BLOCK_HEIGHT;

    block.style.width = block.width + "px";

    block.style.height = BLOCK_HEIGHT + "px";

    block.style.left = "0px";

    block.style.bottom = block.y + "px";

    block.style.background =
    colors[Math.floor(Math.random()*colors.length)];

    game.appendChild(block);

    current = block;
}

/* MOVE BLOCK */

function moveBlock(){

    current.x += speed * direction;

    if(current.x <= 0){

        direction = 1;
    }

    if(current.x + current.width >= GAME_WIDTH){

        direction = -1;
    }

    current.style.left = current.x + "px";
}

/* GAME LOOP */

function animate(){

    if(current){

        moveBlock();
    }

    requestAnimationFrame(animate);
}

/* DROP BLOCK */

function dropBlock(){

    if(!current) return;

    const last = tower[tower.length - 1];

    const overlap =

    Math.min(
        current.x + current.width,
        last.x + last.width
    ) -

    Math.max(current.x,last.x);

    /* GAME OVER */

    if(overlap <= 0){

        endGame();

        return;
    }

    /* CUT BLOCK */

    current.width = overlap;

    current.style.width = overlap + "px";

    current.x =
    Math.max(current.x,last.x);

    current.style.left =
    current.x + "px";

    tower.push({
        x:current.x,
        width:overlap,
        y:current.y,
        el:current
    });

    score++;

    scoreText.innerText = score;

    /* HARD MODE */

    if(score % 5 === 0){

        speed += 0.4;
    }

    /* CAMERA MOVE */

    if(current.y > 300){

        tower.forEach(item=>{

            item.y -= BLOCK_HEIGHT;

            item.el.style.bottom =
            item.y + "px";
        });
    }

    createBlock();
}

/* GAME OVER */

function endGame(){

    gameover.style.display = "flex";

    current = null;
}

/* CONTROLS */

document.addEventListener("click",dropBlock);

document.addEventListener("touchstart",dropBlock);

/* START */

createBlock();

animate();
