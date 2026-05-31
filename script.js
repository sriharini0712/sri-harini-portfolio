// Initialize Portfolio
document.addEventListener('DOMContentLoaded', () => {
    initScrollToTop();
    initNavigation();
    initThemeToggle();
    initHamburgerMenu();
    initTypingEffect();
    initCounterAnimation();
    initProgresseAnimation();
});

// Scroll to Top Button
function initScrollToTop() {
    const scrollBtn = document.querySelector('.scroll-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add('show');
        } else {
            scrollBtn.classList.remove('show');
        }
    });
    
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// Navigation Active Link Highlighting
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    const highlightActiveLink = () => {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            const sectionId = href?.substring(1);
            const section = document.getElementById(sectionId);
            
            if (section) {
                const rect = section.getBoundingClientRect();
                if (rect.top <= 100 && rect.bottom >= 100) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', highlightActiveLink);
    highlightActiveLink();
    
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href?.startsWith('#')) {
                e.preventDefault();
                const sectionId = href.substring(1);
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                    const navMenu = document.querySelector('.nav-menu');
                    if (navMenu) navMenu.classList.remove('active');
                }
            }
        });
    });
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light-mode');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('light-mode');
            const isLight = document.documentElement.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            themeToggle.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
        });
    }
}

// Hamburger Menu
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                navMenu.classList.remove('active');
            }
        });
    }
}

// Typing Effect
function initTypingEffect() {
    const professions = ['Web Developer', 'IoT Enthusiast', 'Tech Innovator', 'Problem Solver'];
    const typedElement = document.querySelector('.typed');
    
    if (!typedElement) return;
    
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentProfession = professions[professionIndex];
        
        if (!isDeleting && charIndex < currentProfession.length) {
            typedElement.textContent += currentProfession.charAt(charIndex);
            charIndex++;
            setTimeout(type, 100);
        } else if (isDeleting && charIndex > 0) {
            typedElement.textContent = currentProfession.substring(0, charIndex - 1);
            charIndex--;
            setTimeout(type, 50);
        } else if (!isDeleting && charIndex === currentProfession.length) {
            isDeleting = true;
            setTimeout(type, 2000);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            setTimeout(type, 500);
        }
    }
    
    type();
}

// Counter Animation for Statistics
function initCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const animateCounters = () => {
        if (hasAnimated) return;
        
        statNumbers.forEach(number => {
            const target = parseInt(number.getAttribute('data-target')) || 0;
            let count = 0;
            const increment = target / 50;
            
            const updateCount = () => {
                count += increment;
                if (count < target) {
                    number.textContent = Math.floor(count) + (target > 100 ? '+' : '');
                    requestAnimationFrame(updateCount);
                } else {
                    number.textContent = target + (target > 100 ? '+' : '');
                }
            };
            
            updateCount();
        });
        
        hasAnimated = true;
    };
    
    window.addEventListener('scroll', () => {
        const statisticsSection = document.querySelector('#statistics');
        if (statisticsSection && !hasAnimated) {
            const rect = statisticsSection.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.75) {
                animateCounters();
            }
        }
    });
}

// Progress Bars Animation
function initProgresseAnimation() {
    const progressBars = document.querySelectorAll('.progress');
    
    progressBars.forEach(bar => {
        // Store the target width before resetting
        const targetWidth = bar.style.width || '85%';
        const numericWidth = parseFloat(targetWidth);
        
        // Start from 0
        bar.style.width = '0';
        
        // Trigger animation after a short delay
        setTimeout(() => {
            bar.style.animation = 'none';
            bar.offsetHeight; // trigger reflow
            bar.style.animation = 'fillBar 1.8s cubic-bezier(0.4,0,0.2,1) forwards';
            bar.style.width = targetWidth;
        }, 100);
    });
}