const confettiContainer = document.getElementById('confetti-container');
const confettiCount = 150; 
const colors = ['#f94144', '#f3722c', '#f8961e', '#f9c74f', '#90be6d', '#43aa8b', '#577590'];

for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti');

    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.top = -20 - (Math.random() * 20) + 'px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 3 + 4) + 's';
    confetti.style.animationDelay = Math.random() * 5 + 's';
    
    const size = Math.random() * 10 + 5;
    confetti.style.width = `${size}px`;
    confetti.style.height = `${size}px`;
    if (Math.random() > 0.5) {
        confetti.style.borderRadius = '50%';
    }

    confettiContainer.appendChild(confetti);
}
