// Agregar funcionalidad de navegación suave
        document.addEventListener('DOMContentLoaded', function() {
            // Animación de aparición para las secciones
            const sections = document.querySelectorAll('.section');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });
            
            sections.forEach(section => {
                section.style.opacity = '0';
                section.style.transform = 'translateY(20px)';
                section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                observer.observe(section);
            });
            
            // Destacar sección actual en el scroll
            window.addEventListener('scroll', function() {
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.offsetTop;
                    const sectionHeight = section.clientHeight;
                    if (scrollY >= (sectionTop - 200)) {
                        current = section.getAttribute('id');
                    }
                });
            });
            
            // Botón de impresión mejorado
            const printBtn = document.querySelector('.print-btn');
            printBtn.addEventListener('mouseenter', function() {
                this.innerHTML = '<i class="fas fa-print"></i> Imprimir / Guardar PDF';
            });
            
            printBtn.addEventListener('mouseleave', function() {
                this.innerHTML = '<i class="fas fa-print"></i> Imprimir Informe';
            });
            
            // Animación para el botón de regreso a unidades
            const backBtn = document.querySelector('.back-to-units-btn');
            backBtn.addEventListener('mouseenter', function() {
                const icon = this.querySelector('i');
                icon.style.transform = 'translateX(-5px)';
            });
            
            backBtn.addEventListener('mouseleave', function() {
                const icon = this.querySelector('i');
                icon.style.transform = 'translateX(0)';
            });
            
            // Confirmación antes de salir (opcional)
            backBtn.addEventListener('click', function(e) {
                // Opcional: Preguntar si está seguro de salir
                // if (!confirm('¿Estás seguro de que quieres regresar al módulo de unidades?')) {
                //     e.preventDefault();
                // }
            });
        });