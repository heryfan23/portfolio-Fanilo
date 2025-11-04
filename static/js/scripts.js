
                        let sitesVisible = false;
                        function toggleSitesWeb() {
                            const btn = document.getElementById('btnSites');
                            const container = document.getElementById('affichage-projets');
                            if (!sitesVisible) {
                                container.innerHTML = `
                                    <h3>Sites web réalisés avec Django</h3>
                                    <ul>
                                        <li><a href="https://teams-express.com" target="_blank" style="color:white">taxi express ivato</a></li>
                                    </ul>
                                `;
                                btn.textContent = 'Cacher les sites web Django';
                                sitesVisible = true;
                            } else {
                                container.innerHTML = '';
                                btn.textContent = 'Voir mes sites web Django';
                                sitesVisible = false;
                            }
                        }

                let videosVisible = false;
                function toggleVideos() {
                    const btn = document.getElementById('btnVideos');
                    const container = document.getElementById('affichage-projets');
                    if (!videosVisible) {
                        container.innerHTML = `
                            <h3>Vidéos de démonstration de logiciels</h3>
                            <div style="margin-bottom:20px;">
                                <h4>ERP Odoo Personnalisé</h4>
                                <p>Système de gestion complet pour entreprise manufacturière avec modules inventory, accounting, et CRM personnalisés.</p>
                                <video width="320" controls>
                                    <source src="/static/video/odoo modules.mp4" type="video/mp4">
                                    Votre navigateur ne supporte pas la vidéo.
                                </video>
                            </div>
                            
                            <div>
                                <h4>Logiciel d'automatisation</h4>
                                <video width="320" controls>
                                    <source src="/static/video/logiciel GMAO.mp4" type="video/mp4">
                                    Votre navigateur ne supporte pas la vidéo.
                                </video>
                                <video width="320" controls>
                                    <source src="/static/video/logiciel eleves.mp4" type="video/mp4">
                                    Votre navigateur ne supporte pas la vidéo.
                                </video>

                            </div>
                        `;
                        btn.textContent = 'Cacher les vidéos de logiciels';
                        videosVisible = true;
                    } else {
                        container.innerHTML = '';
                        btn.textContent = 'Voir les vidéos de logiciels';
                        videosVisible = false;
                    }
                }
function createParticles() {
    return;
}

function handleScrollAnimations() {
    document.querySelectorAll('.fade-in').forEach(element => {
        element.classList.add('visible');
    });
}

function typeWriter() {
    const texts = [
        'Odoo Expert',
        'Développeur Web', 
        'Créateur Mobile',
        'Architecte Logiciel'
    ];
    let textIndex = 0;
    let charIndex = 0;
    const typingElement = document.querySelector('.typing-effect');
    let isDeleting = false;
    
    function type() {
        const currentText = texts[textIndex];
        
        if (!isDeleting) {
            typingElement.textContent = currentText.slice(0, charIndex + 1);
            charIndex++;
            
            if (charIndex === currentText.length) {
                setTimeout(() => { isDeleting = true; }, 2000);
                setTimeout(type, 2000);
            } else {
                setTimeout(type, 100);
            }
        } else {
            typingElement.textContent = currentText.slice(0, charIndex - 1);
            charIndex--;
            
            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 1000);
            } else {
                setTimeout(type, 100);
            }
        }
    }
    
    type();
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function initContactForm() {
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', function(e) {
        const button = form.querySelector('.cta-button');
        const originalText = button.textContent;
        button.textContent = 'Envoi en cours...';
        button.style.background = 'linear-gradient(45deg, #ffaa00, #ff6600)';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            form.submit();
        }, 600);
        e.preventDefault();
    });
}

function initParallax() {
    return;
}

function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillBar = entry.target;
                const width = skillBar.style.width;
                skillBar.style.width = '0%';
                setTimeout(() => {
                    skillBar.style.width = width;
                }, 200);
            }
        });
    });

    skillBars.forEach(bar => observer.observe(bar));
}

function initCardGlowEffect() {
    const cards = document.querySelectorAll('.service-card, .project-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');
        });
    });
}

function createConstellationEffect() {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '-2';
    canvas.style.opacity = '0.3';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles = [];
    const particleCount = 50;
    const connectionDistance = 150;
    const mouseRadius = 200;
    let mousePos = { x: 0, y: 0 };

    // Création des particules
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 1
        });
    }

    document.addEventListener('mousemove', (e) => {
        mousePos = {
            x: e.clientX,
            y: e.clientY
        };
    });

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

            const dx = mousePos.x - particle.x;
            const dy = mousePos.y - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouseRadius) {
                const force = (mouseRadius - distance) / mouseRadius;
                particle.vx -= (dx / distance) * force * 0.02;
                particle.vy -= (dy / distance) * force * 0.02;
            }

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#00ff88';
            ctx.fill();
        });

        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.strokeStyle = `rgba(0, 255, 136, ${1 - distance / connectionDistance})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(draw);
    }

    draw();
}

// Curseur personnalisé
function initCustomCursor() {
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: radial-gradient(circle, #00ff88 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s ease;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
    });

    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'scale(1.5)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'scale(1)';
    });
}

// Navigation mobile
function initMobileNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (!navToggle || !navLinks) return;
    
    navToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    // Fermer le menu au clic sur un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
    
    // Fermer le menu au clic extérieur
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
    
    // Gérer le resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}
// Gestion de l'animation du bouton CTA pendant le scroll
function initButtonAnimation() {
    const ctaButton = document.querySelector('.cta-button');
    if (!ctaButton) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;

        const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
        
        if (scrolled < heroBottom) {
            // Ajout d'un effet de parallaxe au bouton
            const scrollProgress = scrolled / heroBottom;
            ctaButton.style.transform = `translateY(${scrolled * 0.1}px) scale(${1 - scrollProgress * 0.1})`;
        }
    });

    ctaButton.addEventListener('mouseenter', () => {
        ctaButton.style.transform = 'translateY(-3px) scale(1.05)';
    });

    ctaButton.addEventListener('mouseleave', () => {
        ctaButton.style.transform = 'translateY(0) scale(1)';
    });
}

function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            if (sectionTop <= 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// Initialisation de tous les effets
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    createConstellationEffect();
    typeWriter();
    initSmoothScroll();
    initContactForm();
    initParallax();
    animateSkillBars();
    initCardGlowEffect();
    initCustomCursor();
    initMobileNavigation();
    initActiveNavigation();
    initButtonAnimation();
    
    // Rendre tous les éléments visibles immédiatement
    handleScrollAnimations();
    
    // Effet de loading initial
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Easter egg - Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activé
        document.body.style.filter = 'hue-rotate(180deg)';
        setTimeout(() => {
            document.body.style.filter = 'none';
        }, 3000);
        
        const message = document.createElement('div');
        message.textContent = '🎉 Code secret activé! Développeur niveau expert détecté!';
        message.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 255, 136, 0.9);
            color: #0f0f23;
            padding: 20px;
            border-radius: 10px;
            font-weight: bold;
            z-index: 10000;
            animation: bounce 0.5s ease;
        `;
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.remove();
        }, 3000);
        
        konamiCode = [];
    }
});

// Effet de typing dans le terminal

function updateTerminalTime() {
    const timeSpan = document.querySelector('#odoo-expert .odoo-time');
    if (timeSpan) {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        timeSpan.textContent = timeString + ' ';
    }
}

setInterval(updateTerminalTime, 1000);

// Effet de particules au clic
document.addEventListener('click', (e) => {
    const particles = [];
    const particleCount = 6;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #00ff88;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${e.clientX}px;
            top: ${e.clientY}px;
        `;
        
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 2;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        document.body.appendChild(particle);
        
        let opacity = 1;
        let x = 0;
        let y = 0;
        
        function animateParticle() {
            x += vx;
            y += vy;
            opacity -= 0.02;
            
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        }
        
        requestAnimationFrame(animateParticle);
    }
});


