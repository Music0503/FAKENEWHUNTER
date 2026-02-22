// fade.js
document.addEventListener('DOMContentLoaded', () => {
    const fadeLayer = document.getElementById('fade-layer');

    document.querySelectorAll('.restart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            // Fade to black
            fadeLayer.classList.add('active');

            // Wait for 1s transition to complete
            setTimeout(() => {
                // Reset Game State
                if (window.resetState) window.resetState();

                // Reset Sections manually to bypass animation jump
                document.querySelectorAll('section').forEach(sec => sec.classList.remove('active'));

                const startSec = document.getElementById('sec-1');
                startSec.classList.add('active');

                // Pause all videos and reset playhead
                document.querySelectorAll('video').forEach(vid => {
                    vid.pause();
                    vid.currentTime = 0;
                });

                // Play first video
                const startVid = startSec.querySelector('video');
                if (startVid) {
                    startVid.play().catch(e => console.log('Autoplay prevented', e));
                }

                // Remove Fade
                fadeLayer.classList.remove('active');
            }, 1000);
        });
    });
});
