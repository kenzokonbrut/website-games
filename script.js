document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initTypingEffect();
    initContactForm();
    document.getElementById('year').textContent = new Date().getFullYear();
});

function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section');

    const setMenu = (open) => {
        hamburger.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
    };

    hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
    navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    // Tandai menu sesuai section yang sedang dibaca
    const updateActive = () => {
        let current = sections[0].id;
        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = section.id;
        });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
            current = sections[sections.length - 1].id;
        }
        navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${current}`));
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
}

function initTypingEffect() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = document.getElementById('typing-text');
    const phrases = ['Bot Developer', 'Automation Builder', 'Web Developer', 'Problem Solver'];
    let phrase = 0;
    let length = phrases[0].length;
    let deleting = true;

    function tick() {
        length += deleting ? -1 : 1;
        target.textContent = phrases[phrase].slice(0, length);
        let delay = deleting ? 50 : 100;

        if (!deleting && length === phrases[phrase].length) {
            deleting = true;
            delay = 2000;
        } else if (deleting && length === 0) {
            deleting = false;
            phrase = (phrase + 1) % phrases.length;
            delay = 400;
        }
        setTimeout(tick, delay);
    }

    setTimeout(tick, 2000);
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    const button = form.querySelector('button[type="submit"]');
    const endpoint = 'https://formsubmit.co/ajax/admin@kenzoverse.loc.cc';

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        button.disabled = true;
        button.textContent = 'Sending...';
        status.className = 'form-status';
        status.textContent = '';

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(form)
            });
            const result = await response.json();
            if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
            form.reset();
            status.textContent = 'Message sent. I will reply by email.';
        } catch (error) {
            status.classList.add('error');
            status.textContent = 'Message not sent. Please email admin@kenzoverse.loc.cc directly.';
        } finally {
            button.disabled = false;
            button.textContent = 'Send message';
        }
    });
}
