document.addEventListener('DOMContentLoaded', () => {
    'use strict';
    // ==================================================
    // ============= LÓGICA DO CURSOR ANIMADO ===========
    // ==================================================
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    // Verifica se é um dispositivo de toque para desativar o cursor customizado
    const isTouchDevice = () => 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (isTouchDevice()) {
        if (cursorDot) cursorDot.style.display = 'none';
        if (cursorOutline) cursorOutline.style.display = 'none';
    } else {
        // Apenas adiciona os eventos de mouse se não for um dispositivo de toque
        let mouseX = 0, mouseY = 0;
        let outlineX = 0, outlineY = 0;

        window.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Função de animação para suavizar o movimento do outline (Delay elegante)
        const animateCursor = () => {
            outlineX += (mouseX - outlineX) * 0.15; // Ajuste o 0.15 para mais ou menos delay
            outlineY += (mouseY - outlineY) * 0.15;

            if (cursorDot) {
                cursorDot.style.left = `${mouseX}px`;
                cursorDot.style.top = `${mouseY}px`;
            }
            if (cursorOutline) {
                cursorOutline.style.left = `${outlineX}px`;
                cursorOutline.style.top = `${outlineY}px`;
            }
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Adiciona efeito de hover em links e botões
        const interactiveElements = document.querySelectorAll('a, button, .menu-toggle, .btn-term');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseover', () => cursorOutline.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
        });
    }


    // ==================================================
    // ============== LÓGICA DO MENU MÓVEL ==============
    // ==================================================
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });

        // Fecha o menu ao clicar em um link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                mobileNav.classList.remove('active');
            });
        });
    }

    // ==================================================
    // ========= LÓGICA DO TERMINAL "SOBRE MIM" =========
    // ==================================================
    const terminalContent = document.getElementById('terminal-content');
    if (terminalContent) {
        const lines = [
            { text: '<span class="terminal-greeting">Tech CoDesign</span>', type: 'html', delay: 100 },
            { text: '<p class="terminal-headline">Onde o código encontra a estética.</p>', type: 'html' },
            { text: '<p class="terminal-description">A Tech CoDesign é a intersecção exata entre tecnologia e design. Nós não apenas criamos visual; nós programamos experiências de UI/UX e pixelamos soluções estratégicas através de identidades visuais de alta performance. Nosso objetivo é um só: codificar o sucesso da sua marca para que ela domine o ecossistema digital.</p>', type: 'html' }
        ];

        // Renderiza o conteúdo imediatamente sem animação
        lines.forEach(line => {
            const lineElement = document.createElement('div');
            lineElement.innerHTML = line.text;
            terminalContent.appendChild(lineElement);
        });
    }

    // ==================================================
    // ========= LÓGICA DO FORMULÁRIO DE CONTATO ========
    // ==================================================
    const nextButtons = document.querySelectorAll('.next-btn');
    const prevButtons = document.querySelectorAll('.prev-btn');
    const formSteps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');

    let currentStep = 1;

    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep < formSteps.length) {
                currentStep++;
                updateFormSteps();
            }
        });
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep > 1) {
                currentStep--;
                updateFormSteps();
            }
        });
    });

    function updateFormSteps() {
        // Esconde todas as etapas
        formSteps.forEach(step => {
            step.classList.remove('active');
        });
        // Mostra a etapa atual
        document.getElementById(`step-${currentStep}`).classList.add('active');

        // Atualiza a barra de progresso
        progressSteps.forEach((step, index) => {
            step.classList.toggle('active', index < currentStep);
        });
    }

    // ==================================================
    // ========= ANIMAÇÃO DE SCROLL (REVEAL) ============
    // ==================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    // Aplica um delay escalonado para um efeito de cascata
    revealElements.forEach((el, index) => {
        // A cada 5 elementos, o delay reinicia, evitando delays muito longos
        const delay = (index % 5) * 100; // Atraso de 100ms, 200ms, etc.
        el.style.transitionDelay = `${delay}ms`;
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Para de observar após a animação
            }
        });
    }, {
        threshold: 0.1 // Ativa quando 10% do elemento estiver visível
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==================================================
    // ========= EFEITO 3D TILT (PARALLAX MOUSE) ========
    // ==================================================
    const tiltCards = document.querySelectorAll('.focus-card, .project-card, .skill-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calcula a rotação baseada na posição do mouse
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotação
            const rotateY = ((x - centerX) / centerX) * 10;
            
            // Aplica a transformação 3D
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            card.style.zIndex = '10'; // Traz para frente
        });

        card.addEventListener('mouseleave', () => {
            // Reseta a posição suavemente
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            card.style.zIndex = '1';
            
            // Pequeno delay para limpar o estilo inline e permitir que o CSS hover funcione se necessário
            setTimeout(() => {
                card.style.transform = '';
            }, 300);
        });
    });
});