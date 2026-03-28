document.addEventListener('DOMContentLoaded', function() {
    const symbols = ['🌸', '❤️', '🎁', '👩', '🌹'];
    let score = 0;
    let spinsLeft = 10;
    let isSpinning = false;

    const reels = [document.getElementById('reel1'), document.getElementById('reel2'), document.getElementById('reel3')];
    const spinBtn = document.getElementById('spin-btn');
    const resetBtn = document.getElementById('reset-btn');
    const scoreDisplay = document.getElementById('score');
    const spinsDisplay = document.getElementById('spins');
    const messageDisplay = document.getElementById('message');

    function updateDisplay() {
        scoreDisplay.textContent = score;
        spinsDisplay.textContent = spinsLeft;
    }

    function spinReel(reel, delay) {
        return new Promise(resolve => {
            setTimeout(() => {
                const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
                reel.innerHTML = `<div class="symbol">${randomSymbol}</div>`;
                reel.classList.add('spinning');
                setTimeout(() => {
                    reel.classList.remove('spinning');
                    resolve(randomSymbol);
                }, 500);
            }, delay);
        });
    }

    function checkWin(results) {
        const [result1, result2, result3] = results;
        
        if (result1 === result2 && result2 === result3) {
            // 三個相同
            score += 100;
            messageDisplay.textContent = `🎉 恭喜！獲得100分！`;
            reels.forEach(reel => reel.classList.add('winning'));
            setTimeout(() => reels.forEach(reel => reel.classList.remove('winning')), 2000);
        } else if (result1 === result2 || result2 === result3 || result1 === result3) {
            // 兩個相同
            score += 20;
            messageDisplay.textContent = `😊 不錯喔！獲得20分！`;
        } else {
            // 沒有匹配
            score += 5;
            messageDisplay.textContent = `💪 繼續加油！獲得5分鼓勵！`;
        }
    }

    async function spin() {
        if (isSpinning || spinsLeft <= 0) return;
        
        isSpinning = true;
        spinBtn.disabled = true;
        spinsLeft--;
        updateDisplay();
        messageDisplay.textContent = '轉動中...';

        const results = await Promise.all([
            spinReel(reels[0], 0),
            spinReel(reels[1], 200),
            spinReel(reels[2], 400)
        ]);

        checkWin(results);
        updateDisplay();
        
        isSpinning = false;
        spinBtn.disabled = false;

        if (spinsLeft <= 0) {
            spinBtn.disabled = true;
            messageDisplay.textContent = `遊戲結束！最終分數：${score}分。母親節快樂！🎊`;
        }
    }

    function resetGame() {
        score = 0;
        spinsLeft = 10;
        updateDisplay();
        messageDisplay.textContent = '點擊「拉桿」開始遊戲！';
        spinBtn.disabled = false;
        reels.forEach(reel => {
            reel.innerHTML = '<div class="symbol">🌸</div>';
            reel.classList.remove('winning');
        });
    }

    spinBtn.addEventListener('click', spin);
    resetBtn.addEventListener('click', resetGame);

    // 初始化
    updateDisplay();
});