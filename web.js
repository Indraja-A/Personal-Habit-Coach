document.addEventListener('DOMContentLoaded', () => {
    const checks = document.querySelectorAll('.habit-cb');
    const ring = document.getElementById('progress-circle');
    const percLabel = document.getElementById('perc-label');
    const statusText = document.getElementById('main-status');
    const subStatus = document.getElementById('sub-status');
    const resetBtn = document.getElementById('reset-btn');

    // Update Date
    document.getElementById('date-label').innerText = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

    function updateApp() {
        const total = checks.length;
        const active = Array.from(checks).filter(c => c.checked).length;
        const progress = Math.round((active / total) * 100);

        // Update UI
        percLabel.innerText = `${progress}%`;
        ring.style.strokeDasharray = `${progress}, 100`;
        subStatus.innerText = `${active} of ${total} habits finished`;

        if (progress === 100) {
            statusText.innerText = "Elite Level! 🏆";
            statusText.style.color = "var(--neon-green)";
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.7 } });
        } else {
            statusText.innerText = "Fuel Your Energy";
            statusText.style.color = "white";
        }

        saveData();
    }

    function saveData() {
        const states = Array.from(checks).map(c => c.checked);
        localStorage.setItem('habitStates', JSON.stringify(states));
    }

    function loadData() {
        const saved = JSON.parse(localStorage.getItem('habitStates'));
        if (saved) {
            checks.forEach((c, i) => c.checked = saved[i]);
        }
        updateApp();
    }

    checks.forEach(c => c.addEventListener('change', updateApp));
    resetBtn.addEventListener('click', () => {
        if(confirm("Ready to start a fresh day?")) {
            checks.forEach(c => c.checked = false);
            updateApp();
        }
    });

    loadData();
});