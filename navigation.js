// navigation.js
document.addEventListener('DOMContentLoaded', () => {

    // Track first user interaction to unmute all videos
    let hasInteracted = false;

    function unmuteAllVideos() {
        if (!hasInteracted) {
            hasInteracted = true;
            document.querySelectorAll('video').forEach(vid => {
                vid.muted = false;
            });
            // Force the CURRENT video to restart with sound to ensure browser updates
            const activeVid = document.querySelector('section.active video');
            if (activeVid) {
                activeVid.muted = false;
                activeVid.currentTime = 0; // Restart to ensure sync
                activeVid.play().catch(e => console.log('Final unmute failed:', e));
            }
        }
    }

    // Global click listener to catch first gesture anywhere
    document.addEventListener('click', unmuteAllVideos, { once: true });

    function navigateTo(targetId) {
        const currentActive = document.querySelector('section.active');

        // Immediate Game Over Check
        if (targetId.startsWith('sec-') && !targetId.includes('-') && window.state) {
            if (window.state.credibility <= 0 || window.state.followers <= 0) {
                targetId = 'sec-7';
            }
        }

        const nextSection = document.getElementById(targetId);

        if (nextSection && currentActive !== nextSection) {
            // Pause current video
            const currentVid = currentActive.querySelector('video');
            if (currentVid) {
                currentVid.pause();
                currentVid.currentTime = 0;
            }

            currentActive.classList.remove('active');

            // Play next video with audio
            const nextVid = nextSection.querySelector('video');
            if (nextVid) {
                nextVid.currentTime = 0;
                nextVid.muted = false;
                nextVid.play().catch(e => console.log('Autoplay prevented:', e));
            }

            nextSection.classList.add('active');
        }
    }

    // Go next buttons
    document.querySelectorAll('.go-next').forEach(btn => {
        btn.addEventListener('click', (e) => {
            unmuteAllVideos();
            const target = e.target.getAttribute('data-target');
            if (target) navigateTo(target);
        });
    });

    // Choices buttons
    document.querySelectorAll('.correct-choice, .wrong-choice').forEach(btn => {
        btn.addEventListener('click', (e) => {
            unmuteAllVideos();
            const target = e.target.getAttribute('data-target');
            const isCorrect = e.target.classList.contains('correct-choice');

            if (window.updateScore) {
                window.updateScore(isCorrect);
            }

            if (target) navigateTo(target);
        });
    });

    // Expose navigateTo globally
    window.navigateTo = navigateTo;
});
