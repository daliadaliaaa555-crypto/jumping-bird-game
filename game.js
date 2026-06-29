const gameContainer = document.getElementById('game-container');
const bird = document.getElementById('bird');
const scoreBoard = document.getElementById('score-board');
const gameOverScreen = document.getElementById('game-over-screen');
const msgTitle = document.getElementById('msg-title');
const msgDesc = document.getElementById('msg-desc');

// متغيرات اللعبة الأساسية
let birdTop = 200;
let gravity = 2;
let velocity = 0;
let isGameOver = true;
let score = 0;
let gameLoopInterval;
let pipeInterval;
let pipes = [];

// حلقة تشغيل اللعبة والحركة
function gameLoop() {
    if (isGameOver) return;

    // تطبيق الجاذبية
    velocity += 0.4;
    birdTop += velocity;
    bird.style.top = birdTop + 'px';

    // تدوير الطائر بحسب اتجاه حركته
    if (velocity < 0) {
        bird.style.transform = 'rotate(-20deg)';
    } else {
        bird.style.transform = 'rotate(20deg)';
    }

    // الارتطام بالأرض أو السقف
    if (birdTop >= 476 || birdTop <= 0) {
        endGame();
    }

    // تحريك الأنابيب وفحص الاصطدام
    pipes.forEach((pipeObj, index) => {
        let pipeLeft = parseInt(pipeObj.topPipe.style.left);
        pipeLeft -= 3;

        pipeObj.topPipe.style.left = pipeLeft + 'px';
        pipeObj.bottomPipe.style.left = pipeLeft + 'px';

        // حساب النقاط عند المرور
        if (!pipeObj.passed && pipeLeft < 50) {
            pipeObj.passed = true;
            score++;
            scoreBoard.innerText = score;
        }

        // فحص الاصطدام بالأنابيب
        if (pipeLeft > 10 && pipeLeft < 84) {
            if (birdTop < pipeObj.topHeight || birdTop + 24 > 500 - pipeObj.bottomHeight) {
                endGame();
            }
        }

        // حذف الأنابيب الخارجة من الشاشة
        if (pipeLeft < -60) {
            pipeObj.topPipe.remove();
            pipeObj.bottomPipe.remove();
            pipes.splice(index, 1);
        }
    });
}

// القفز
function jump() {
    if (isGameOver) return;
    velocity = -6.5;
}

// التحكم عبر زر الـ Space
window.addEventListener('keydown', function(e) {
    if (e.code === 'Space') {
        jump();
        e.preventDefault();
    }
});

// توليد الأنابيب
function generatePipes() {
    if (isGameOver) return;

    const gap = 130;
    const minHeight = 50;
    const maxHeight = 250;
    const topHeight = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
    const bottomHeight = 500 - topHeight - gap;

    const topPipe = document.createElement('div');
    topPipe.classList.add('pipe');
    topPipe.style.height = topHeight + 'px';
    topPipe.style.top = '0px';
    topPipe.style.left = '400px';

    const bottomPipe = document.createElement('div');
    bottomPipe.classList.add('pipe');
    bottomPipe.style.height = bottomHeight + 'px';
    bottomPipe.style.bottom = '0px';
    bottomPipe.style.left = '400px';

    gameContainer.appendChild(topPipe);
    gameContainer.appendChild(bottomPipe);

    pipes.push({
        topPipe: topPipe,
        bottomPipe: bottomPipe,
        topHeight: topHeight,
        bottomHeight: bottomHeight,
        passed: false
    });
}

// بدء جولة جديدة
function startGame(event) {
    event.stopPropagation();

    document.querySelectorAll('.pipe').forEach(pipe => pipe.remove());
    pipes = [];

    birdTop = 200;
    velocity = 0;
    score = 0;
    scoreBoard.innerText = score;
    isGameOver = false;

    gameOverScreen.style.display = 'none';

    clearInterval(gameLoopInterval);
    clearInterval(pipeInterval);
    
    gameLoopInterval = setInterval(gameLoop, 20);
    pipeInterval = setInterval(generatePipes, 2000);
}

// عند الخسارة
function endGame() {
    isGameOver = true;
    clearInterval(gameLoopInterval);
    clearInterval(pipeInterval);
    
    msgTitle.innerText = "للاسف خسرت! 💥";
    msgDesc.innerText = `مجموع نقاطك هو: ${score}`;
    gameOverScreen.style.display = 'flex';
}