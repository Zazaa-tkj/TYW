(function() {
    "use strict";

    // =============================================
    // 1. OPENING : HIDE & SCROLL TO LETTER
    // =============================================
    const opening = document.getElementById('opening');
    const openBtn = document.getElementById('openLetterBtn');

    openBtn.addEventListener('click', function() {
        opening.classList.add('hidden');
        setTimeout(() => {
            opening.style.display = 'none';
            document.getElementById('main-letter').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }, 600);
    });

    // =============================================
    // 2. PARTICLES (Canvas)
    // =============================================
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let w, h;

    function resizeCanvas() {
        const rect = canvas.parentElement.getBoundingClientRect();
        w = rect.width;
        h = rect.height;
        canvas.width = w;
        canvas.height = h;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const PARTICLE_COUNT = 42;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2.4 + 1.0,
            dx: (Math.random() - 0.5) * 0.4,
            dy: (Math.random() - 0.5) * 0.4 - 0.12,
            alpha: Math.random() * 0.4 + 0.25,
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, w, h);
        for (let p of particles) {
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > w) p.dx *= -1;
            if (p.y < 0 || p.y > h) {
                p.y = h;
                p.dy = -Math.abs(p.dy) * 0.3;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(235, 215, 195, ${p.alpha})`;
            ctx.shadowColor = 'rgba(210, 180, 160, 0.2)';
            ctx.shadowBlur = 12;
            ctx.fill();
        }
        requestAnimationFrame(drawParticles);
    }
    drawParticles();

    // =============================================
    // 3. TYPEWRITER EFFECT (Scene 2)
    // =============================================
    const letterBody = document.getElementById('typewriter');
    const paragraphs = letterBody.querySelectorAll('p');

    function typewriterEffect() {
        let delay = 0;
        paragraphs.forEach((p, index) => {
            const text = p.textContent;
            p.textContent = '';
            p.style.opacity = '1';

            const chars = text.split('');
            let charIndex = 0;

            setTimeout(() => {
                const interval = setInterval(() => {
                    if (charIndex < chars.length) {
                        p.textContent += chars[charIndex];
                        charIndex++;
                    } else {
                        clearInterval(interval);
                        p.classList.add('show');
                    }
                }, 18);
            }, delay);

            delay += chars.length * 18 + 400;
        });
    }

    // Trigger typewriter when letter card is visible
    const letterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                typewriterEffect();
                letterObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });

    const letterCard = document.querySelector('.letter-card');
    if (letterCard) {
        letterObserver.observe(letterCard);
    }

    // =============================================
    // 4. SCROLL ANIMATION (Reason Cards + Memory)
    // =============================================
    const animElements = document.querySelectorAll('.reason-card, .memory-item');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = parseFloat(el.getAttribute('data-delay')) || 0;
                setTimeout(() => {
                    el.classList.add('visible');
                }, delay * 600);
                scrollObserver.unobserve(el);
            }
        });
    }, { threshold: 0.2, rootMargin: '0px 0px -20px 0px' });

    animElements.forEach(el => scrollObserver.observe(el));

    // =============================================
    // 5. BINTANG JATUH & HATI (Last Message)
    // =============================================
    const nightSky = document.getElementById('nightSky');

    function createStars(count = 28) {
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            const size = Math.random() * 3 + 2;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = Math.random() * 100 + '%';
            star.style.animationDuration = (Math.random() * 8 + 6) + 's';
            star.style.animationDelay = (Math.random() * 12) + 's';
            star.style.opacity = Math.random() * 0.5 + 0.2;
            nightSky.appendChild(star);
        }
    }

    function createHearts(count = 16) {
        const heartSymbols = ['🤍', '♥', '♡'];
        for (let i = 0; i < count; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-float';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 1.6 + 0.8) + 'rem';
            heart.style.animationDuration = (Math.random() * 10 + 8) + 's';
            heart.style.animationDelay = (Math.random() * 14) + 's';
            heart.style.opacity = Math.random() * 0.25 + 0.06;
            nightSky.appendChild(heart);
        }
    }

    createStars(30);
    createHearts(18);

    // =============================================
    // 6. PREVENT OVERFLOW & SMOOTH
    // =============================================
    console.log('✨ Thank You For Everything 🤍 — Digital Letter');

})();