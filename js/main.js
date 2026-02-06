// js/main.js - VERSIÓN MEJORADA CON EFECTOS VISUALES

document.addEventListener('DOMContentLoaded', function() {
    console.log('Portafolio cargado - Versión mejorada');
    
    // ===== MENÚ MÓVIL =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        // Crear botón de menú móvil si no existe
        if (!mobileMenuBtn.innerHTML) {
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
        
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Cerrar menú al hacer clic en enlace
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
    }
    
    // ===== ANIMACIONES AL SCROLL =====
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.unit-card, .competency-card, .feature-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.classList.add('fade-in');
            }
        });
    };
    
    // Ejecutar al cargar y al hacer scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Ejecutar inicialmente
    
    // ===== EFECTOS HOVER MEJORADOS =====
    // Efecto en tarjetas
    document.querySelectorAll('.unit-card, .competency-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.08)';
        });
    });
    
    // Efecto en botones
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 7px 14px rgba(0, 0, 0, 0.1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===== EFECTO DE CARGA PROGRESIVA =====
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Añadir clase para transición suave
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Manejar errores de imagen
        img.addEventListener('error', function() {
            console.warn('Error cargando imagen:', this.src);
            this.style.opacity = '1';
            
            // Si es imagen de perfil, usar placeholder
            if (this.classList.contains('profile-img') || this.src.includes('profile')) {
                this.src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="%23f0f0f0"/><text x="100" y="100" font-family="Arial" font-size="18" fill="%23999" text-anchor="middle" dominant-baseline="middle">Foto</text></svg>';
            }
        });
    });
    
    // ===== EFECTO PARALLAX SUAVE EN HERO =====
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (heroSection.querySelector('.hero-content')) {
                heroSection.querySelector('.hero-content').style.transform = `translateY(${rate}px)`;
            }
        });
    }
    
    // ===== CONTADOR ANIMADO PARA ESTADÍSTICAS =====
    const counterElements = document.querySelectorAll('.counter');
    if (counterElements.length > 0) {
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000; // 2 segundos
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        };
        
        // Usar Intersection Observer para activar contadores cuando sean visibles
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        counterElements.forEach(counter => {
            observer.observe(counter);
        });
    }
    
    // ===== VALIDACIÓN DE FORMULARIOS (si se añaden) =====
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let isValid = true;
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#ff4444';
                    
                    // Crear mensaje de error si no existe
                    let errorMsg = input.nextElementSibling;
                    if (!errorMsg || !errorMsg.classList.contains('error-msg')) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'error-msg';
                        errorMsg.style.color = '#ff4444';
                        errorMsg.style.fontSize = '0.9rem';
                        errorMsg.style.marginTop = '5px';
                        errorMsg.textContent = 'Este campo es obligatorio';
                        input.parentNode.insertBefore(errorMsg, input.nextSibling);
                    }
                } else {
                    input.style.borderColor = '';
                    const errorMsg = input.nextElementSibling;
                    if (errorMsg && errorMsg.classList.contains('error-msg')) {
                        errorMsg.remove();
                    }
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                // Animación de shake para el formulario
                form.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    form.style.animation = '';
                }, 500);
            }
        });
    });
    
    // ===== DETECCIÓN DE PÁGINA ACTUAL =====
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html') ||
            (linkHref !== 'index.html' && currentPage.includes(linkHref.replace('.html', '')))) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    // ===== EFECTO DE TEXTO TIPOWRITER (para hero si se quiere) =====
    const typewriterElement = document.querySelector('.typewriter');
    if (typewriterElement) {
        const text = typewriterElement.textContent;
        typewriterElement.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                typewriterElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Iniciar después de 500ms
        setTimeout(typeWriter, 500);
    }
    
    // ===== PRELOADER (opcional, se puede activar/desactivar) =====
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                document.body.style.overflow = 'auto';
            }, 500);
        });
    } else {
        // Si no hay preloader, asegurar que el body sea scrollable
        document.body.style.overflow = 'auto';
    }
    
    // ===== DARK MODE TOGGLE (opcional) =====
    const darkModeToggle = document.querySelector('.dark-mode-toggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            const icon = this.querySelector('i');
            if (document.body.classList.contains('dark-mode')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
                localStorage.setItem('darkMode', 'enabled');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
                localStorage.setItem('darkMode', 'disabled');
            }
        });
        
        // Verificar preferencia guardada
        if (localStorage.getItem('darkMode') === 'enabled') {
            document.body.classList.add('dark-mode');
            const icon = darkModeToggle.querySelector('i');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
    
    // ===== TOOLTIPS =====
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const tooltipText = this.getAttribute('data-tooltip');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = tooltipText;
            tooltip.style.position = 'absolute';
            tooltip.style.background = '#333';
            tooltip.style.color = 'white';
            tooltip.style.padding = '5px 10px';
            tooltip.style.borderRadius = '4px';
            tooltip.style.fontSize = '0.85rem';
            tooltip.style.zIndex = '1000';
            tooltip.style.whiteSpace = 'nowrap';
            
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
            tooltip.style.left = (rect.left + (rect.width - tooltip.offsetWidth) / 2) + 'px';
            
            this._tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });
    
    // ===== COPIAR ENLACE AL PORTAPAPELES =====
    const copyButtons = document.querySelectorAll('.copy-link');
    copyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const link = this.getAttribute('data-link') || window.location.href;
            
            navigator.clipboard.writeText(link).then(() => {
                // Feedback visual
                const originalText = this.textContent;
                this.textContent = '¡Copiado!';
                this.style.background = '#4CAF50';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.background = '';
                }, 2000);
            }).catch(err => {
                console.error('Error al copiar: ', err);
                alert('No se pudo copiar el enlace');
            });
        });
    });
    
    // ===== NUEVAS FUNCIONALIDADES PARA EFECTOS VISUALES =====
    
    // 1. Generador de partículas para hero
    function createParticles() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        // Crear contenedor de partículas si no existe
        let particlesContainer = document.querySelector('.particles-container');
        if (!particlesContainer) {
            particlesContainer = document.createElement('div');
            particlesContainer.className = 'particles-container';
            hero.appendChild(particlesContainer);
        }
        
        // Crear partículas
        const particleCount = 20;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Posición aleatoria
            particle.style.left = Math.random() * 100 + '%';
            particle.style.width = Math.random() * 10 + 5 + 'px';
            particle.style.height = particle.style.width;
            
            // Opacidad aleatoria
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            
            // Animación con delay aleatorio
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = Math.random() * 10 + 10 + 's';
            
            particlesContainer.appendChild(particle);
        }
    }
    
    // 2. Efecto de tilt en tarjetas
    function addTiltEffect() {
        const cards = document.querySelectorAll('.feature-card, .unit-card, .competency-card, .structure-card, .profile-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateY = (x - centerX) / 25;
                const rotateX = (centerY - y) / 25;
                
                card.style.transform = `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-10px)
                `;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
                setTimeout(() => {
                    card.style.transition = 'transform 0.5s ease';
                    setTimeout(() => {
                        card.style.transition = '';
                    }, 500);
                }, 0);
            });
        });
    }
    
    // 3. Animación de barras de progreso
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const width = bar.getAttribute('data-width') || '100%';
                        bar.style.width = width;
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            observer.observe(bar);
        });
    }
    
    // 4. Efecto de scroll suave mejorado
    function enhancedSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const targetPosition = targetElement.offsetTop - 80;
                    const startPosition = window.pageYOffset;
                    const distance = targetPosition - startPosition;
                    const duration = 1000;
                    let start = null;
                    
                    function animation(currentTime) {
                        if (start === null) start = currentTime;
                        const timeElapsed = currentTime - start;
                        const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
                        window.scrollTo(0, run);
                        if (timeElapsed < duration) requestAnimationFrame(animation);
                    }
                    
                    function easeInOutQuad(t, b, c, d) {
                        t /= d/2;
                        if (t < 1) return c/2*t*t + b;
                        t--;
                        return -c/2 * (t*(t-2) - 1) + b;
                    }
                    
                    requestAnimationFrame(animation);
                }
            });
        });
    }
    
    // 5. Efecto de revelación de elementos al hacer scroll
    function revealOnScroll() {
        const revealElements = document.querySelectorAll('.stagger-item');
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                        revealObserver.unobserve(entry.target);
                    }, entry.target.dataset.delay || 0);
                }
            });
        }, { threshold: 0.1 });
        
        revealElements.forEach((element, index) => {
            element.dataset.delay = index * 100;
            revealObserver.observe(element);
        });
    }
    
    // 6. Efecto de sonido visual para interacciones
    function addVisualFeedback() {
        const interactiveElements = document.querySelectorAll('.btn, .nav-menu a, .card');
        
        interactiveElements.forEach(element => {
            element.addEventListener('click', function(e) {
                // Crear efecto de onda
                if (this.classList.contains('btn-wave')) {
                    const wave = document.createElement('div');
                    wave.style.position = 'absolute';
                    wave.style.borderRadius = '50%';
                    wave.style.background = 'rgba(255, 255, 255, 0.5)';
                    wave.style.transform = 'scale(0)';
                    wave.style.animation = 'ripple 0.6s linear';
                    
                    const rect = this.getBoundingClientRect();
                    wave.style.width = Math.max(rect.width, rect.height) + 'px';
                    wave.style.height = wave.style.width;
                    wave.style.left = e.clientX - rect.left - parseInt(wave.style.width) / 2 + 'px';
                    wave.style.top = e.clientY - rect.top - parseInt(wave.style.height) / 2 + 'px';
                    
                    this.appendChild(wave);
                    
                    setTimeout(() => {
                        wave.remove();
                    }, 600);
                }
            });
        });
    }
    
    // 7. Animación de iconos flotantes
    function animateIcons() {
        const icons = document.querySelectorAll('.feature-icon i, .competency-icon i');
        
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.animation = 'float 1s ease-in-out';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.animation = '';
            });
        });
    }
    
    // 8. Efecto parallax mejorado para hero
    function enhanceParallax() {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (hero.querySelector('.hero-content')) {
                hero.querySelector('.hero-content').style.transform = `translateY(${rate}px)`;
            }
            
            // Efecto parallax en partículas
            const particles = document.querySelectorAll('.particle');
            particles.forEach(particle => {
                const speed = parseFloat(particle.getAttribute('data-speed') || 0.5);
                particle.style.transform = `translateY(${scrolled * speed * -0.5}px)`;
            });
        });
    }
    
    // 9. Animación de gradiente en fondo
    function animateBackgroundGradient() {
        const gradientElements = document.querySelectorAll('.animated-gradient');
        
        gradientElements.forEach(element => {
            element.style.animationDuration = Math.random() * 10 + 20 + 's';
        });
    }
    
    // 10. Inicializar todas las funcionalidades
    function initVisualEffects() {
        createParticles();
        addTiltEffect();
        animateSkillBars();
        enhancedSmoothScroll();
        revealOnScroll();
        addVisualFeedback();
        animateIcons();
        enhanceParallax();
        animateBackgroundGradient();
        
        // Aplicar animaciones escalonadas a elementos existentes
        document.querySelectorAll('.feature-card, .unit-card, .competency-card').forEach((card, index) => {
            card.classList.add('stagger-item');
            card.dataset.delay = index * 100;
        });
    }
    
    // Ejecutar efectos visuales después de un breve delay
    setTimeout(initVisualEffects, 500);
});

// Añadir animación shake para formularios
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
    
    .dark-mode {
        background-color: #1a1a1a;
        color: #f0f0f0;
    }
    
    .dark-mode .navbar,
    .dark-mode .footer {
        background-color: #0a0a1a;
    }
    
    .dark-mode .unit-card,
    .dark-mode .competency-card,
    .dark-mode .profile-content {
        background-color: #2a2a2a;
        color: #f0f0f0;
    }
    
    .preloader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #1a237e;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s, visibility 0.5s;
    }
    
    .spinner {
        width: 50px;
        height: 50px;
        border: 5px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 1s ease-in-out infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    .fade-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
        transition: opacity 0.5s ease, transform 0.5s ease;
    }
    
    .stagger-item.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(style);