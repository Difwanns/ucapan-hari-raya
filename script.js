// DOM Elements
const nameInput = document.getElementById('name-input');
const submitBtn = document.getElementById('submit-btn');
const personalMessage = document.getElementById('personal-message');
const maafCard = document.getElementById('maaf-card');
const harapanCard = document.getElementById('harapan-card');
const doaCard = document.getElementById('doa-card');
const modal = document.getElementById('modal');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');
const shareBtn = document.getElementById('share-btn');
const copyBtn = document.getElementById('copy-btn');

// Messages for modal
const messages = {
    maaf: `Dalam kedalaman hati yang tulus, aku memohon maaf atas segala kesalahan yang pernah kulakukan. Maafkanlah aku, wahai saudaraku, atas kata-kata yang melukai, atas tindakan yang menyakiti. Semoga maaf ini membersihkan hati kita, dan membawa kita lebih dekat dalam ikatan persaudaraan.`,
    harapan: `Semoga tahun ini membawa harapan baru, cahaya yang lebih terang, dan kedamaian yang lebih dalam. Mari kita jadikan setiap hari sebagai kesempatan untuk tumbuh, belajar, dan berbagi kebaikan. Harapan kita adalah dunia yang lebih baik, dimulai dari diri kita sendiri.`,
    doa: `Ya Allah, kabulkanlah doa kami untuk kebaikan dunia dan akhirat. Berikanlah kami kekuatan untuk menjalani hidup dengan penuh keikhlasan, kasih sayang, dan keadilan. Semoga doa ini menjadi jembatan menuju rahmat-Mu yang luas. Amin.`
};

// Initialize particles
function initParticles() {
    const particles = document.querySelectorAll('.particle');
    particles.forEach((particle, index) => {
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 10}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
    });
}

// Generate realistic stars
function generateStars() {
    const starsContainer = document.querySelector('.stars');
    for (let i = 0; i < 50; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.width = `${Math.random() * 3 + 1}px`;
        star.style.height = star.style.width;
        star.style.animationDelay = `${Math.random() * 5}s`;
        star.style.animationDuration = `${Math.random() * 3 + 2}s`;
        starsContainer.appendChild(star);
    }
}

// Intersection Observer for scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.animationPlayState = 'paused';
        observer.observe(section);
    });

    // Observe cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.style.animationPlayState = 'paused';
        observer.observe(card);
    });
}

// Personalized Message Functionality
submitBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (name) {
        personalMessage.textContent = `Selamat Hari Raya Idul Fitri, ${name}. Mohon maaf lahir dan batin atas segala kesalahan yang pernah terjadi. Semoga kita selalu dalam lindungan Allah SWT.`;
        personalMessage.style.opacity = '1';
        nameInput.value = '';
        // Add bounce animation
        personalMessage.style.animation = 'bounceIn 0.5s ease-out';
    } else {
        alert('Silakan masukkan nama Anda.');
    }
});

// Card Click Events
maafCard.addEventListener('click', () => {
    modalText.textContent = messages.maaf;
    modal.style.display = 'block';
});

harapanCard.addEventListener('click', () => {
    modalText.textContent = messages.harapan;
    modal.style.display = 'block';
});

doaCard.addEventListener('click', () => {
    modalText.textContent = messages.doa;
    modal.style.display = 'block';
});

// Modal Close
closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Share Button (Simulate)
shareBtn.addEventListener('click', () => {
    const shareText = 'Selamat Hari Raya Idul Fitri! Mohon maaf lahir dan batin. Kunjungi website ucapan ini untuk pesan yang lebih indah.';
    if (navigator.share) {
        navigator.share({
            title: 'Ucapan Hari Raya',
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Pesan telah disalin ke clipboard!');
        });
    }
});

// Copy Button
copyBtn.addEventListener('click', () => {
    const copyText = 'Selamat Hari Raya Idul Fitri! Mohon maaf lahir dan batin. Semoga kita selalu dalam kebaikan dan berkah.';
    navigator.clipboard.writeText(copyText).then(() => {
        alert('Pesan telah disalin ke clipboard!');
    });
});

// Smooth Scroll for Sections (Optional)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Parallax Effect (Light)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    document.querySelector('.moon').style.transform = `translateY(${rate}px)`;
});

// Mouse movement effect on landing
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    const moon = document.querySelector('.moon');
    moon.style.transform = `translate(${mouseX * 20 - 10}px, ${mouseY * 20 - 10}px)`;
});

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    generateStars();
    initScrollAnimations();
});