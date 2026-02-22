// ending-check.js
// This script handles the final check at the end of the game
function checkEnding() {
    // New Logic: (Credibility + Followers) / 2
    const averageStat = (window.state.credibility + window.state.followers) / 2;

    if (averageStat >= 50) {
        if (window.navigateTo) window.navigateTo('sec-6');
    } else {
        if (window.navigateTo) window.navigateTo('sec-7');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Any button with .show-result will trigger the final branching
    document.querySelectorAll('.show-result').forEach(btn => {
        btn.addEventListener('click', () => {
            checkEnding();
        });
    });
});
