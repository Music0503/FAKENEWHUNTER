// audio.js — BGM controller + volume toggle
document.addEventListener('DOMContentLoaded', () => {
    const bgm = document.getElementById('bgm');
    const btn = document.getElementById('vol-toggle');
    if (!bgm || !btn) return;

    bgm.volume = 0.6; // clearly audible

    let bgmStarted = false;

    function startBGM() {
        if (!bgmStarted) {
            bgmStarted = true;
            bgm.play().catch(() => { });
        }
    }

    // Start BGM on first user gesture
    document.addEventListener('click', startBGM, { once: true });

    // Toggle mute
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        startBGM();
        bgm.muted = !bgm.muted;
        btn.textContent = bgm.muted ? '🔇' : '🔊';
    });
});
