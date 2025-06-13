// Lyrics toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const collaborationHighlight = document.querySelector('.collaboration-highlight');

    if (collaborationHighlight) {
        // Add snow container
        const partnershipBanner = collaborationHighlight.querySelector('.partnership-banner');
        if (partnershipBanner && !partnershipBanner.querySelector('.snow-container')) {
            const snowContainer = document.createElement('div');
            snowContainer.className = 'snow-container';

            // Create 20 snow particles
            for (let i = 1; i <= 20; i++) {
                const snowParticle = document.createElement('div');
                snowParticle.className = 'snow-particle';
                snowContainer.appendChild(snowParticle);
            }

            partnershipBanner.appendChild(snowContainer);
        }

        // Enhanced mouse tracking for subtle 3D effect (no tilting)
        collaborationHighlight.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Very subtle movement without rotation
            const moveX = (x - centerX) / 50;
            const moveY = (y - centerY) / 50;

            const banner = this.querySelector('.partnership-banner');
            if (banner) {
                banner.style.transform = `
                    translateY(-5px) 
                    translateX(${moveX}px)
                    translateZ(${moveY}px)
                    perspective(1000px)
                `;
            }
        });

        // Reset transform on mouse leave
        collaborationHighlight.addEventListener('mouseleave', function() {
            const banner = this.querySelector('.partnership-banner');
            if (banner) {
                banner.style.transform = '';
            }
        });

        // Add click animation
        collaborationHighlight.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });

        // Add focus support for accessibility
        collaborationHighlight.addEventListener('focus', function() {
            this.style.outline = '3px solid rgba(102, 126, 234, 0.5)';
            this.style.outlineOffset = '4px';
        });

        collaborationHighlight.addEventListener('blur', function() {
            this.style.outline = 'none';
        });
    }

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

    // Enhanced music card interactions
    const musicCards = document.querySelectorAll('.music-card');

    musicCards.forEach(card => {
        // Add mouse enter event for extra reliability
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.05)';
            this.style.boxShadow = '0 20px 60px rgba(102, 126, 234, 0.15)';
            this.style.borderColor = 'rgba(102, 126, 234, 0.3)';
            this.style.background = 'linear-gradient(135deg, #fefefe, #f8f9ff)';
            this.style.zIndex = '10';
        });

        // Add mouse leave event
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 25px rgba(0,0,0,0.08)';
            this.style.borderColor = '#e2e8f0';
            this.style.background = 'white';
            this.style.zIndex = 'auto';
        });

        // Add touch support for mobile devices
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });

        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 150);
        });

        // Enhanced audio player interaction within music cards
        const audioPlayer = card.querySelector('.audio-player');
        if (audioPlayer) {
            audioPlayer.addEventListener('play', function() {
                card.style.borderColor = 'rgba(102, 126, 234, 0.5)';
                card.style.boxShadow = '0 8px 30px rgba(102, 126, 234, 0.2)';
            });

            audioPlayer.addEventListener('pause', function() {
                card.style.borderColor = '#e2e8f0';
                card.style.boxShadow = '0 4px 25px rgba(0,0,0,0.08)';
            });
        }
    });

    // Enhanced technique card interactions
    const techniqueCards = document.querySelectorAll('.technique-card');

    techniqueCards.forEach(card => {
        // Add mouse enter event for extra reliability
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.05)';
            this.style.boxShadow = '0 20px 50px rgba(102, 126, 234, 0.15)';
            this.style.borderColor = 'rgba(102, 126, 234, 0.3)';
            this.style.background = 'linear-gradient(135deg, #f0f4ff, #e8f2ff)';
            this.style.zIndex = '10';
        });

        // Add mouse leave event
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.05)';
            this.style.borderColor = '#e2e8f0';
            this.style.background = 'linear-gradient(135deg, #f8f9ff, #f0f4ff)';
            this.style.zIndex = 'auto';
        });

        // Add touch support for mobile devices
        card.addEventListener('touchstart', function() {
            this.classList.add('touch-active');
        });

        card.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-active');
            }, 150);
        });

        // Enhanced audio player interaction within technique cards
        const audioPlayer = card.querySelector('.audio-player');
        if (audioPlayer) {
            audioPlayer.addEventListener('play', function() {
                card.style.borderColor = 'rgba(102, 126, 234, 0.5)';
                card.style.boxShadow = '0 8px 30px rgba(102, 126, 234, 0.2)';
            });

            audioPlayer.addEventListener('pause', function() {
                card.style.borderColor = '#e2e8f0';
                card.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.05)';
            });
        }
    });

    // Enhanced diagram interaction
    const diagrams = document.querySelectorAll('.pipeline-diagram');

    diagrams.forEach(diagram => {
        // Add click to zoom functionality
        diagram.addEventListener('click', function() {
            if (this.style.transform === 'scale(1.5)') {
                this.style.transform = 'scale(1)';
                this.style.zIndex = 'auto';
                this.style.position = 'relative';
                this.style.cursor = 'zoom-in';
            } else {
                this.style.transform = 'scale(1.5)';
                this.style.zIndex = '1000';
                this.style.position = 'relative';
                this.style.cursor = 'zoom-out';
                this.style.transition = 'all 0.3s ease';
            }
        });

        // Add loading state
        diagram.addEventListener('load', function() {
            this.style.opacity = '1';
        });

        // Add error handling
        diagram.addEventListener('error', function() {
            this.parentElement.innerHTML = `
                <div style="padding: 2rem; color: #e53e3e; text-align: center;">
                    <i class="fas fa-exclamation-triangle" style="font-size: 2rem; margin-bottom: 1rem;"></i>
                    <p>Diagram could not be loaded</p>
                </div>
            `;
        });
    });

    // Enhanced genre tag interactions
    const genreTags = document.querySelectorAll('.genre-tag-small');

    genreTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(2deg)';
            this.style.boxShadow = '0 6px 12px rgba(102, 126, 234, 0.4)';
        });

        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.boxShadow = '0 2px 4px rgba(102, 126, 234, 0.2)';
        });
    });

    // Performance note interaction
    const performanceNotes = document.querySelectorAll('.performance-note');

    performanceNotes.forEach(note => {
        note.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(8px) scale(1.02)';
            this.style.boxShadow = '0 6px 20px rgba(66, 133, 244, 0.25)';
        });

        note.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0) scale(1)';
            this.style.boxShadow = '0 4px 15px rgba(66, 133, 244, 0.2)';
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

// Enhanced Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';

            // Add staggered animation for cards
            if (entry.target.classList.contains('music-card') || entry.target.classList.contains('technique-card')) {
                const cards = document.querySelectorAll('.music-card, .technique-card');
                const cardIndex = Array.from(cards).indexOf(entry.target);
                entry.target.style.animationDelay = `${cardIndex * 0.1}s`;
            }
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

// Observe cards for entrance animations
document.querySelectorAll('.music-card, .technique-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px) scale(0.9)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Audio player global enhancements
document.querySelectorAll('.audio-player').forEach(player => {
    // Pause other players when one starts playing
    player.addEventListener('play', function() {
        document.querySelectorAll('.audio-player').forEach(otherPlayer => {
            if (otherPlayer !== this && !otherPlayer.paused) {
                otherPlayer.pause();
            }
        });
    });

    // Add loading state
    player.addEventListener('loadstart', function() {
        this.style.opacity = '0.7';
    });

    player.addEventListener('canplay', function() {
        this.style.opacity = '1';
    });

    // Add error handling
    player.addEventListener('error', function() {
        console.warn('Audio failed to load:', this.src);
        this.style.opacity = '0.5';
    });
});

// Keyboard navigation enhancement
document.addEventListener('keydown', function(e) {
    // ESC key to close any zoomed diagrams
    if (e.key === 'Escape') {
        document.querySelectorAll('.pipeline-diagram').forEach(diagram => {
            if (diagram.style.transform === 'scale(1.5)') {
                diagram.style.transform = 'scale(1)';
                diagram.style.zIndex = 'auto';
                diagram.style.cursor = 'zoom-in';
            }
        });
    }
});

// Add subtle parallax effect to hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const heroHeader = document.querySelector('.hero-header');

    if (heroHeader && scrolled < window.innerHeight) {
        const speed = scrolled * 0.5;
        heroHeader.style.transform = `translateY(${speed}px)`;
    }
});

// Enhanced performance optimization
window.addEventListener('load', function() {
    // Preload audio files on hover for better UX
    document.querySelectorAll('.music-card, .technique-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            const audioPlayer = this.querySelector('.audio-player source');
            if (audioPlayer && !audioPlayer.preloaded) {
                const audio = new Audio();
                audio.src = audioPlayer.src;
                audio.preload = 'metadata';
                audioPlayer.preloaded = true;
            }
        }, { once: true });
    });
});
