document.addEventListener('DOMContentLoaded', () => {
    const landingPage = document.getElementById('landing-page');
    const gamePage = document.getElementById('game-page');
    const resultPage = document.getElementById('result-page');
    const playButton = document.getElementById('play-button');
    const leftButton = document.getElementById('left-button');
    const rightButton = document.getElementById('right-button');
    const resultText = document.getElementById('result-text');
    const restartButton = document.getElementById('restart-button');
    const countdownElement = document.getElementById('countdown');
    const backgroundMusic = document.getElementById('background-music');
    const trainSound = document.getElementById('train-sound');
    const train = document.querySelector('.train');

    let countdown;
    let timer;

    playButton.addEventListener('click', transitionToGame);
    leftButton.addEventListener('click', () => {
        clearInterval(timer);
        animateTrain('left');
        showResult('You chose to save the old man. The small boy has died.');
    });
    rightButton.addEventListener('click', () => {
        clearInterval(timer);
        animateTrain('right');
        showResult('You chose to save the small boy. The old man has died.');
    });
    restartButton.addEventListener('click', resetGame);

    function transitionToGame() {
        resetTrainAnimation();
        landingPage.classList.remove('active');
        gamePage.classList.add('active');
        startCountdown();
        playBackgroundMusic();
    }

    function startCountdown() {
        countdown = 10;
        countdownElement.textContent = countdown;
        timer = setInterval(() => {
            countdown--;
            countdownElement.textContent = countdown;
            if (countdown === 0) {
                clearInterval(timer);
                animateTrain('both');
                showResult('Time is up! Both the boy and the old man have died.');
            }
        }, 1000);
    }

    function animateTrain(direction) {
        resetTrainAnimation();

        if (direction === 'left') {
            train.classList.add('train-move-left');
        } else if (direction === 'right') {
            train.classList.add('train-move-right');
        }

        setTimeout(() => {
            stopBackgroundMusic();
            playTrainSound();
        }, 3000); // Adjust timing to match the animation duration
    }

    function showResult(result) {
        setTimeout(() => {
            gamePage.classList.remove('active');
            resultText.textContent = result;
            resultPage.classList.add('active');
        }, 3000); // Adjust timing to match the animation duration
    }

    function resetGame() {
        resetTrainAnimation();
        resultPage.classList.remove('active');
        landingPage.classList.add('active');
    }

    function resetTrainAnimation() {
        train.classList.remove('train-move-left', 'train-move-right');
        train.style.bottom = '-100px'; // Reset position
        train.style.left = '50%';
        train.style.transform = 'translateX(-50%)';
    }

    function playBackgroundMusic() {
        backgroundMusic.play();
    }

    function stopBackgroundMusic() {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
    }

    function playTrainSound() {
        trainSound.play();
    }
});
