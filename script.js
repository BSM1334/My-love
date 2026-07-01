const themeRoot = document.documentElement;
const heartCore = document.getElementById('heartCore');
const surpriseButton = document.getElementById('surpriseButton');
const envelopeButton = document.getElementById('envelopeButton');
const musicButton = document.getElementById('musicButton');
const romanticAudio = document.getElementById('romanticAudio');
const musicChange = document.getElementById('musicChange');
const audioPicker = document.getElementById('audioPicker');
const quoteCarousel = document.getElementById('quoteCarousel');
const quotes = Array.from(document.querySelectorAll('.quote'));
const counterEls = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
};

const startDate = new Date('2026-04-16T00:00:00');
let quoteIndex = 0;
let musicOn = false;

function createDecorations() {
    const layer = document.querySelector('.background-layer');
    const items = 24;
    for (let i = 0; i < items; i += 1) {
        const el = document.createElement('span');
        el.className = i % 2 === 0 ? 'floating-heart' : 'floating-petal';
        el.textContent = i % 2 === 0 ? '💗' : '';
        el.style.left = `${Math.random() * 100}%`;
        el.style.top = `${Math.random() * 100}%`;
        el.style.animationDuration = `${8 + Math.random() * 10}s`;
        el.style.animationDelay = `${-Math.random() * 10}s`;
        layer.appendChild(el);
    }
}

function revealOnScroll() {
    const items = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.2 });

    items.forEach((item) => observer.observe(item));
}

function updateCounter() {
    const now = new Date();
    const diff = now - startDate;
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    counterEls.days.textContent = String(days).padStart(2, '0');
    counterEls.hours.textContent = String(hours).padStart(2, '0');
    counterEls.minutes.textContent = String(minutes).padStart(2, '0');
    counterEls.seconds.textContent = String(seconds).padStart(2, '0');
}

function startQuoteCarousel() {
    if (!quotes || quotes.length === 0) return;
    setInterval(() => {
        try {
            quotes[quoteIndex].classList.remove('active');
            quoteIndex = (quoteIndex + 1) % quotes.length;
            quotes[quoteIndex].classList.add('active');
        } catch (err) {
            // defensive: in case DOM changed
            console.warn('Quote carousel error', err);
        }
    }, 4000);
}

function burstHearts(x, y) {
    for (let i = 0; i < 16; i += 1) {
        const heart = document.createElement('div');
        heart.className = 'heart-burst';
        heart.textContent = '💗';
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        heart.style.transform = `translate(${(Math.random() - 0.5) * 120}px, ${(Math.random() - 0.5) * 120}px)`;
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 900);
    }
}

function createSparkles(x, y) {
    for (let i = 0; i < 10; i += 1) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${x}px`;
        sparkle.style.top = `${y}px`;
        sparkle.style.transform = `translate(${(Math.random() - 0.5) * 80}px, ${(Math.random() - 0.5) * 80}px)`;
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 800);
    }
}

function createConfetti() {
    for (let i = 0; i < 40; i += 1) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = `${Math.random() * window.innerWidth}px`;
        confetti.style.top = '-10px';
        confetti.style.background = ['#ff6b81', '#e91e63', '#ffd700', '#d8b4fe'][i % 4];
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 1300);
    }
}

function showSurprise() {
    createConfetti();
    document.body.style.transition = 'background 0.5s ease';
    document.body.style.background = 'linear-gradient(135deg, #ffecf4 0%, #ffd7ea 45%, #f5e7ff 100%)';
    setTimeout(() => {
        document.body.style.background = '';
    }, 1000);
    const message = document.createElement('div');
    message.textContent = 'أنتي مفضّلتي إلى الأبد. 💖';
    message.style.position = 'fixed';
    message.style.top = '50%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.padding = '1rem 1.3rem';
    message.style.borderRadius = '999px';
    message.style.background = 'rgba(0, 0, 0, 0.9)';
    message.style.boxShadow = '0 16px 35px rgba(0,0,0,0.12)';
    message.style.zIndex = '200';
    document.body.appendChild(message);
    setTimeout(() => message.remove(), 2100);
}

if (heartCore) {
    heartCore.addEventListener('click', (event) => {
        try {
            heartCore.classList.remove('is-active');
            void heartCore.offsetWidth;
            heartCore.classList.add('is-active');
            const rect = heartCore.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            burstHearts(x, y);
            createSparkles(x, y);

            // show visible toast feedback so user knows click registered
            showClickToast('حبيبه قلبي يا عيوشتي');

            try {
                const audioContext = new (window.AudioContext || window.webkitAudioContext)();
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(480, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(720, audioContext.currentTime + 0.15);
                gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.2);
                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);
                oscillator.start();
                oscillator.stop(audioContext.currentTime + 0.2);
            } catch (err) {
                console.warn('AudioContext error', err);
            }
        } catch (err) {
            console.error('Heart click handler error', err);
        }
    });
} else {
    console.warn('heartCore element not found');
}

// create and manage a simple on-screen toast for click feedback
function showClickToast(text = 'Clicked') {
    let toast = document.querySelector('.click-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'click-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = text;
    // trigger show
    toast.classList.add('show');
    clearTimeout(toast._hideTimeout);
    toast._hideTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 1100);
}

if (surpriseButton) surpriseButton.addEventListener('click', showSurprise);

if (envelopeButton) envelopeButton.addEventListener('click', () => {
    envelopeButton.classList.toggle('is-open');
});

if (musicButton) musicButton.addEventListener('click', async () => {
    if (!romanticAudio) { showClickToast('لا يوجد مقطع صوتي'); return; }
    if (!musicOn) {
        // try to play (must be user gesture)
        romanticAudio.volume = 0.25;
        try {
            await romanticAudio.play();
            musicOn = true;
            musicButton.textContent = '⏸️';
            musicButton.style.transform = 'scale(1.05)';
            showClickToast('الموسيقى تعمل');
        } catch (err) {
            console.warn('Audio play failed', err);
            showClickToast('اضغط مرة أخرى للسماح بتشغيل الصوت');
        }
    } else {
        romanticAudio.pause();
        musicOn = false;
        musicButton.textContent = '▶️';
        musicButton.style.transform = 'scale(1)';
        showClickToast('تم إيقاف الموسيقى');
    }
});

// allow changing the music file to a local romantic/classy track
if (musicChange && audioPicker && romanticAudio) {
    musicChange.addEventListener('click', () => audioPicker.click());
    audioPicker.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
            const url = URL.createObjectURL(file);
            romanticAudio.src = url;
            romanticAudio.load();
            musicOn = true;
            romanticAudio.play().catch(() => { });
            musicButton.textContent = '🎶';
            showClickToast('الموسيقى مُحملة');
        } catch (err) {
            console.error('Failed to load selected audio', err);
            showClickToast('خطأ بتحميل المقطع');
        }
    });
}

document.addEventListener('mousemove', (event) => {
    const glower = document.querySelector('.cursor-glow');
    if (!glower) return;
    glower.style.left = `${event.clientX}px`;
    glower.style.top = `${event.clientY}px`;
});

// dark mode enforced by default
createDecorations();
// revealOnScroll(); // disabled so all sections display immediately
updateCounter();
setInterval(updateCounter, 1000);
startQuoteCarousel();

if (romanticAudio) {
    // don't autoplay; wait for user click. set initial icon
    romanticAudio.volume = 0.25;
    musicOn = false;
    if (musicButton) musicButton.textContent = '▶️';
}
