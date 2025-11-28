// Get all page elements
const landingPage = document.getElementById('landingPage');
const letterPage = document.getElementById('letterPage');
const galleryPage = document.getElementById('galleryPage');
const surprisePage = document.getElementById('surprisePage');

// Get all buttons
const envelope = document.getElementById('envelope');
const btnGallery = document.getElementById('btnGallery');
const btnSurprise = document.getElementById('btnSurprise');
const btnBackFromGallery = document.getElementById('btnBackFromGallery');
const btnBackFromSurprise = document.getElementById('btnBackFromSurprise');
const playVideoBtn = document.getElementById('playVideoBtn');
const videoContainer = document.getElementById('videoContainer');
const loveVideo = document.getElementById('loveVideo');

// Tulip field
const tulipField = document.getElementById('tulipField');

// State
let envelopeOpened = false;
let currentQuoteIndex = 0;
let quoteInterval;

// Initialize
init();

function init() {
    createTulipField();
    startTulipAnimation();
    setupEventListeners();
}

// Create animated tulip field background
function createTulipField() {
    for (let i = 0; i < 20; i++) {
        createFloatingTulip();
    }
}

function createFloatingTulip() {
    const tulip = document.createElement('div');
    tulip.textContent = '🌷';
    tulip.style.position = 'absolute';
    tulip.style.fontSize = Math.random() * 20 + 25 + 'px';
    tulip.style.left = Math.random() * 100 + '%';
    tulip.style.top = '-50px';
    tulip.style.opacity = Math.random() * 0.5 + 0.3;
    tulip.style.animation = `fall ${Math.random() * 10 + 15}s linear infinite`;
    tulip.style.animationDelay = Math.random() * 5 + 's';
    tulipField.appendChild(tulip);
}

function startTulipAnimation() {
    setInterval(() => {
        createFloatingTulip();
    }, 3000);
}

// Add falling animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            top: 110%;
            transform: translateX(${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg);
        }
    }
`;
document.head.appendChild(style);

// Setup event listeners
function setupEventListeners() {
    envelope.addEventListener('click', openEnvelope);
    btnGallery.addEventListener('click', openGallery);
    btnSurprise.addEventListener('click', openSurprise);
    btnBackFromGallery.addEventListener('click', backToLetter);
    btnBackFromSurprise.addEventListener('click', backToLetter);
    playVideoBtn.addEventListener('click', playVideo);
    
    // Photo frame click handlers (for adding images)
    document.querySelectorAll('.photo-frame').forEach(frame => {
        frame.addEventListener('click', handlePhotoClick);
    });
}

// Open envelope animation
function openEnvelope() {
    if (envelopeOpened) return;
    
    envelopeOpened = true;
    envelope.classList.add('opening');
    
    // Add sparkle effects
    createSparkles(envelope);
    
    setTimeout(() => {
        landingPage.style.display = 'none';
        letterPage.classList.add('active');
        createHeartBurst();
    }, 1500);
}

// Navigate to gallery
function openGallery() {
    letterPage.classList.remove('active');
    galleryPage.classList.add('active');
    animatePhotoCards();
}

// Navigate to surprise page
function openSurprise() {
    letterPage.classList.remove('active');
    surprisePage.classList.add('active');
}

// Back to letter
function backToLetter() {
    galleryPage.classList.remove('active');
    surprisePage.classList.remove('active');
    letterPage.classList.add('active');
    
    // Pause and hide video when going back
    if (loveVideo) {
        loveVideo.pause();
        videoContainer.classList.remove('active');
        playVideoBtn.classList.remove('hidden');
    }
}

// Play video
function playVideo() {
    videoContainer.classList.add('active');
    playVideoBtn.classList.add('hidden');
    
    // Auto play video
    loveVideo.play();
    
    // Show play button again when video ends
    loveVideo.addEventListener('ended', function() {
        playVideoBtn.classList.remove('hidden');
        playVideoBtn.textContent = '▶ Play Again';
    });
}

// Photo click handler (placeholder for adding real images)
function handlePhotoClick(e) {
    const frame = e.currentTarget;
    const content = frame.querySelector('.photo-content');
    const hint = frame.querySelector('.upload-hint');
    
    // You can implement file upload here
    alert('💙 To add your photos:\n\n1. Save your images in the same folder\n2. In HTML, replace the photo-content div with:\n   <img src="your-photo.jpg" style="width: 100%; height: 350px; object-fit: cover; border-radius: 10px;">');
}

// Sparkle effect
function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.textContent = ['✨', '💙', '🌷', '💕'][Math.floor(Math.random() * 4)];
            sparkle.style.position = 'fixed';
            sparkle.style.left = rect.left + rect.width / 2 + 'px';
            sparkle.style.top = rect.top + rect.height / 2 + 'px';
            sparkle.style.fontSize = Math.random() * 20 + 15 + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '9999';
            sparkle.style.animation = `sparkleOut ${Math.random() * 1 + 1}s ease-out forwards`;
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 2000);
        }, i * 50);
    }
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleOut {
        to {
            transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px) rotate(${Math.random() * 360}deg) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Heart burst effect
function createHeartBurst() {
    const hearts = ['💙', '💕', '💖', '💗', '💓'];
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = Math.random() * 30 + 20 + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            
            const angle = (i / 20) * Math.PI * 2;
            const distance = Math.random() * 300 + 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            heart.style.animation = `burstOut 1.5s ease-out forwards`;
            heart.style.setProperty('--tx', tx + 'px');
            heart.style.setProperty('--ty', ty + 'px');
            
            document.body.appendChild(heart);
            
            setTimeout(() => heart.remove(), 1500);
        }, i * 30);
    }
}

const burstStyle = document.createElement('style');
burstStyle.textContent = `
    @keyframes burstOut {
        to {
            transform: translate(var(--tx), var(--ty)) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(burstStyle);

// Animate photo cards on gallery load
function animatePhotoCards() {
    const cards = document.querySelectorAll('.photo-item');
    cards.forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = '';
        }, 50);
    });
}

// Add continuous sparkle cursor effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        const sparkle = document.createElement('div');
        sparkle.textContent = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        sparkle.style.fontSize = '15px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'fadeOut 1s ease-out forwards';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
});

const fadeOutStyle = document.createElement('style');
fadeOutStyle.textContent = `
    @keyframes fadeOut {
        to {
            transform: translateY(-30px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(fadeOutStyle);

console.log('💙 Love letter loaded successfully! Click the envelope to begin your journey... 🌷');
