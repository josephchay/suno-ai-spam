// Lyrics toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.lyrics-toggle');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const lyricsContent = document.getElementById(targetId);
            const chevron = this.querySelector('.chevron-icon');

            if (lyricsContent) {
                const isShowing = lyricsContent.classList.contains('show');

                if (isShowing) {
                    // Hide with slide up animation
                    lyricsContent.classList.remove('show');
                    lyricsContent.classList.add('hide');
                    chevron.classList.remove('rotated');
                    this.classList.remove('active');

                    // Update button text
                    const span = this.querySelector('span');
                    span.innerHTML = '<i class="fas fa-file-text"></i>&nbsp;&nbsp;View Lyrics';

                    // After animation completes, hide the element
                    setTimeout(() => {
                        if (lyricsContent.classList.contains('hide')) {
                            lyricsContent.style.display = 'none';
                            lyricsContent.classList.remove('hide');
                        }
                    }, 400);

                } else {
                    // Show with slide down animation
                    lyricsContent.style.display = 'block';
                    lyricsContent.classList.add('show');
                    chevron.classList.add('rotated');
                    this.classList.add('active');

                    // Update button text
                    const span = this.querySelector('span');
                    span.innerHTML = '<i class="fas fa-file-text"></i>&nbsp;&nbsp;Hide Lyrics';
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
