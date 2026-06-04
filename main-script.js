document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Video Autoplay Logic ---
    const video = document.getElementById('stark-logo-video');

    if (video) {
        video.play().catch(error => {
            console.log("Autoplay prevented:", error);
            document.body.addEventListener('click', () => {
                video.play();
            }, { once: true });
        });
    }

    // --- 2. Music Player Logic ---
    const audioElement = document.getElementById('background-music');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const volumeSlider = document.getElementById('volume-slider');

    const playIcon = '<svg viewBox="0 0 24 24"><path d="M8,5.14V19.14L19,12.14L8,5.14Z"></path></svg>';
    const pauseIcon = '<svg viewBox="0 0 24 24"><path d="M14,19H18V5H14M6,19H10V5H6V19Z"></path></svg>';

    audioElement.volume = 0.5;

    playPauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (audioElement.paused) {
            audioElement.play();
            playPauseBtn.innerHTML = pauseIcon;
        } else {
            audioElement.pause();
            playPauseBtn.innerHTML = playIcon;
        }
    });

    volumeSlider.addEventListener('input', (e) => {
        audioElement.volume = e.target.value;
    });

    if (audioElement.paused) {
        playPauseBtn.innerHTML = playIcon;
    } else {
        playPauseBtn.innerHTML = pauseIcon;
    }

    const tryAudioAutoplay = async () => {
        try {
            await audioElement.play();
            playPauseBtn.innerHTML = pauseIcon;
        } catch (err) {
            console.log("Audio autoplay prevented. Waiting for interaction.");
            playPauseBtn.innerHTML = playIcon;

            const startAudioOnInteraction = () => {
                audioElement.play();
                playPauseBtn.innerHTML = pauseIcon;
                document.removeEventListener('click', startAudioOnInteraction);
                document.removeEventListener('keydown', startAudioOnInteraction);
            };

            document.addEventListener('click', startAudioOnInteraction);
            document.addEventListener('keydown', startAudioOnInteraction);
        }
    };

    tryAudioAutoplay();

    // --- 3. Snow Effect ---
    createSnowEffect();
});

function createSnowEffect() {
    const snowContainer = document.createElement('div');
    snowContainer.id = 'snow-container';
    snowContainer.style.position = 'fixed';
    snowContainer.style.top = '0';
    snowContainer.style.left = '0';
    snowContainer.style.width = '100%';
    snowContainer.style.height = '100%';
    snowContainer.style.pointerEvents = 'none';
    snowContainer.style.zIndex = '0'; 
    document.body.appendChild(snowContainer);

    const snowflakeCount = 30; 
    const snowflakeChars = ['❄', '❅', '❆']; 

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');

        snowflake.innerText = snowflakeChars[Math.floor(Math.random() * snowflakeChars.length)];

        const size = Math.random() * 1.5 + 0.8 + 'rem'; 
        const left = Math.random() * 100 + 'vw';
        const animationDuration = Math.random() * 5 + 8 + 's'; 
        const animationDelay = Math.random() * 10 + 's'; 
        const opacity = Math.random() * 0.5 + 0.3;

        snowflake.style.fontSize = size;
        snowflake.style.left = left;
        snowflake.style.opacity = opacity;
        snowflake.style.animationDuration = animationDuration;
        snowflake.style.animationDelay = animationDelay;
        snowflake.style.transform = `rotate(${Math.random() * 360}deg)`;

        snowContainer.appendChild(snowflake);
    }
}