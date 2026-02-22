// state.js
let state = {
    credibility: 100,
    followers: 100
};

const credEl = document.getElementById('credibility-val');
const follEl = document.getElementById('followers-val');
const credBox = credEl.parentElement;
const follBox = follEl.parentElement;

function updateScore(isCorrect) {
    const credChange = isCorrect ? 80 : -100;
    const follChange = isCorrect ? 80 : -100;

    state.credibility += credChange;
    state.followers += follChange;

    // No longer clamping to 100 max, allowing infinite growth for correct answers

    renderScore(isCorrect);
}

function renderScore(isCorrect = null) {
    credEl.innerText = state.credibility;
    follEl.innerText = state.followers;

    if (isCorrect !== null) {
        animateStat(credEl, credBox, isCorrect);
        animateStat(follEl, follBox, isCorrect);
    }
}

function animateStat(el, box, isCorrect) {
    el.className = 'stat-val ' + (isCorrect ? 'up' : 'down');
    box.classList.add('bump');

    setTimeout(() => {
        el.className = 'stat-val';
        box.classList.remove('bump');
    }, 600);
}

function resetState() {
    state.credibility = 100;
    state.followers = 100;
    renderScore();
}

// Expose state globally for checking conditions in navigation
window.state = state;
window.updateScore = updateScore;
window.resetState = resetState;
