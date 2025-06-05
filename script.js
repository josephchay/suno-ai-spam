// Lyrics toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.lyrics-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const lyricsContent = document.getElementById(targetId);
            const chevron = this.querySelector('.chevron-icon');

            if (lyricsContent) {
                lyricsContent.classList.toggle('show');
                chevron.classList.toggle('rotated');
                this.classList.toggle('active');

                // Update button text
                const span = this.querySelector('span');
                if (lyricsContent.classList.contains('show')) {
                    span.innerHTML = '<i class="fas fa-file-text"></i>&nbsp;&nbsp;Hide Lyrics';
                } else {
                    span.innerHTML = '<i class="fas fa-file-text"></i>&nbsp;&nbsp;View Lyrics';
                }
            }
        });
    });
});

// Smooth scrolling for better UX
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

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});
