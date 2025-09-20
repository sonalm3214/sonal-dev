// Main JavaScript for Sonal Singh Portfolio

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// Initialize all portfolio functionality
function initializePortfolio() {
    handleLoading();
    setupScrollEffects();
    setupThemeToggle();
    setupContactModal();
    setupAnimations();
    setupSkillInteractions();
    setupTypingAnimation();
    setupParticleBackground();
    setupFormHandling();
    setupKeyboardNavigation();
}

// Loading screen handler
function handleLoading() {
    window.addEventListener('load', () => {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.classList.add('hidden');
            setTimeout(() => {
                loading.style.display = 'none';
            }, 500);
        }
    });
}

// Scroll effects and scroll-to-top button
function setupScrollEffects() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    window.addEventListener('scroll', () => {
        // Show/hide scroll to top button
        if (window.pageYOffset > 300) {
            scrollToTopBtn?.classList.add('visible');
        } else {
            scrollToTopBtn?.classList.remove('visible');
        }
        
        // Parallax effect for header
        const header = document.querySelector('header');
        if (header) {
            const scrolled = window.pageYOffset;
            header.style.transform = `translateY(${scrolled * 0.1}px)`;
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn?.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Smooth scrolling for anchor links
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

// Theme toggle functionality
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    let isDark = true;
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light') {
        toggleToLightTheme();
        isDark = false;
    }
    
    themeToggle?.addEventListener('click', () => {
        if (isDark) {
            toggleToLightTheme();
        } else {
            toggleToDarkTheme();
        }
        isDark = !isDark;
        localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
    });
    
    function toggleToLightTheme() {
        document.body.className = 'bg-white text-gray-800 antialiased leading-relaxed transition-all duration-300';
        themeToggle.textContent = '☀️';
        
        // Update card backgrounds for light theme
        document.querySelectorAll('.bg-slate-900\\/50').forEach(el => {
            el.classList.add('bg-gray-100');
        });
    }
    
    function toggleToDarkTheme() {
        document.body.className = 'bg-slate-950 text-slate-200 antialiased leading-relaxed transition-all duration-300';
        themeToggle.textContent = '🌙';
        
        // Restore dark theme
        document.querySelectorAll('.bg-gray-100').forEach(el => {
            el.classList.remove('bg-gray-100');
        });
    }
}

// Contact modal functionality
function setupContactModal() {
    const modal = document.getElementById('contactModal');
    const closeBtn = document.getElementById('closeModal');
    
    // Show modal function
    window.showContactModal = function() {
        modal?.classList.add('show');
        document.body.style.overflow = 'hidden';
        // Focus first input for accessibility
        setTimeout(() => {
            const firstInput = modal?.querySelector('input[name="name"]');
            firstInput?.focus();
        }, 100);
    };
    
    // Hide modal function
    window.hideContactModal = function() {
        modal?.classList.remove('show');
        document.body.style.overflow = 'auto';
    };
    
    // Close button
    closeBtn?.addEventListener('click', hideContactModal);
    
    // Click outside to close
    modal?.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideContactModal();
        }
    });
}

// Animation setup using Intersection Observer
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'all 0.6s ease';
        observer.observe(section);
    });
}

// Skill interactions
function setupSkillInteractions() {
    // Skill descriptions
    const skillDescriptions = {
        'Python': 'Primary programming language for data science, ML, and backend development. Experience with libraries like pandas, numpy, scikit-learn, and Flask.',
        'SQL': 'Database querying and management with MySQL. Experience in complex data analysis, joins, optimization, and database design.',
        'Flask': 'Lightweight web framework for building REST APIs and web applications. Used in multiple projects for backend development and API creation.',
        'TensorFlow': 'Deep learning framework for building and training neural networks, especially for image processing and NLP tasks. Experience with model deployment.',
        'Keras': 'High-level neural networks API running on top of TensorFlow. Used for rapid prototyping of deep learning models and experimentation.',
        'OpenCV': 'Computer vision library for image processing and analysis tasks. Experience in image preprocessing, feature extraction, and computer vision applications.',
        'scikit-learn': 'Machine learning library for Python. Experience with classification, regression, clustering algorithms, and model evaluation techniques.',
        'Git/GitHub': 'Version control system for tracking changes and collaborative development. Strong portfolio showcasing various projects and contributions.',
        'MySQL': 'Relational database management system. Experience in database design, optimization, complex queries, and data modeling.',
        'REST APIs': 'Experience in designing and developing RESTful web services for data exchange, integration, and microservices architecture.',
        'NLP': 'Natural Language Processing for text analysis, sentiment analysis, language understanding, and text preprocessing tasks.',
        'Machine Learning': 'Experience with supervised/unsupervised learning, model training, evaluation, hyperparameter tuning, and deployment strategies.',
        'Data Analysis': 'Experience in data cleaning, visualization, statistical analysis, and extracting actionable insights from complex datasets.',
        'Agile': 'Experience working in Agile development methodology with iterative development, sprint planning, and collaborative teamwork.'
    };
    
    // Add click handlers to skill tags
    window.showSkillInfo = function(skillName) {
        const description = skillDescriptions[skillName] || `Experienced in ${skillName} with practical project applications.`;
        
        // Create skill info modal
        const skillModal = document.createElement('div');
        skillModal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        skillModal.innerHTML = `
            <div class="bg-slate-800 p-6 rounded-xl max-w-md mx-4 border border-slate-600">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-xl font-semibold text-slate-100 flex items-center">
                        <span class="mr-2">💡</span>${skillName}
                    </h3>
                    <button onclick="this.closest('.fixed').remove()" class="text-slate-400 hover:text-slate-200 text-2xl">&times;</button>
                </div>
                <p class="text-slate-300 leading-relaxed mb-4">${description}</p>
                <div class="flex space-x-2">
                    <button onclick="this.closest('.fixed').remove()" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors">
                        Close
                    </button>
                    <a href="https://github.com/sonalm3214" target="_blank" class="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded-lg transition-colors text-center">
                        View Projects
                    </a>
                </div>
            </div>
        `;
        
        document.body.appendChild(skillModal);
        
        // Auto-remove after 10 seconds
        setTimeout(() => {
            if (document.body.contains(skillModal)) {
                document.body.removeChild(skillModal);
            }
        }, 10000);
    };
}

// Typing animation for name
function setupTypingAnimation() {
    setTimeout(() => {
        const element = document.querySelector('.typing-animation');
        if (!element) return;
        
        const text = element.textContent;
        element.textContent = '';
        let i = 0;
        
        function typeWriter() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Start blinking cursor effect
                setInterval(() => {
                    element.style.borderRightColor = 
                        element.style.borderRightColor === 'transparent' ? '#3b82f6' : 'transparent';
                }, 500);
            }
        }
        
        typeWriter();
    }, 1000);
}

// Particle background effect
function setupParticleBackground() {
    function createParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: #3b82f6;
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            opacity: ${Math.random() * 0.3 + 0.1};
            animation: float 15s linear forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (document.body.contains(particle)) {
                document.body.removeChild(particle);
            }
        }, 15000);
    }
    
    // Create particles periodically (only on desktop)
    if (!isMobileDevice()) {
        setInterval(createParticle, 3000);
    }
}

// Form handling
function setupFormHandling() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData);
        
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Show loading state
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-70');
        
        // Simulate form submission (replace with actual implementation)
        setTimeout(() => {
            // Success message
            showNotification(`Thank you ${data.name}! I'll get back to you soon at ${data.email}.`, 'success');
            
            hideContactModal();
            e.target.reset();
            
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.classList.remove('opacity-70');
        }, 2000);
    });
}

// Resume download functionality
window.downloadResume = function() {
    // Check if resume file exists
    const resumePath = 'assets/resume/Sonal_Singh_Resume.pdf';
    
    // Create download link
    const link = document.createElement('a');
    link.href = resumePath;
    link.download = 'Sonal_Singh_Resume.pdf';
    
    // Simulate click
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Track download
    console.log('Resume download initiated');
    
    // Show notification
    showNotification('Resume download started! 📄', 'info');
};

// Keyboard navigation
function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        switch(e.key) {
            case 'Escape':
                // Close any open modals
                hideContactModal();
                document.querySelectorAll('.fixed').forEach(modal => {
                    if (modal.id !== 'themeToggle' && modal.id !== 'scrollToTop' && modal.id !== 'loading') {
                        modal.remove();
                    }
                });
                break;
            case 'h':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    document.querySelector('header')?.scrollIntoView({ behavior: 'smooth' });
                }
                break;
            case 'c':
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    showContactModal();
                }
                break;
        }
    });
}

// Utility functions
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 transform translate-x-full`;
    
    const colors = {
        success: 'bg-green-600 text-white',
        error: 'bg-red-600 text-white',
        info: 'bg-blue-600 text-white',
        warning: 'bg-yellow-600 text-white'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Slide out and remove
    setTimeout(() => {
        notification.style.transform = 'translateX(full)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Performance monitoring
function initPerformanceMonitoring() {
    window.addEventListener('load', () => {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`🚀 Portfolio loaded in ${loadTime}ms`);
        
        if (loadTime > 3000) {
            console.warn('⚠️ Slow loading detected. Consider optimizing assets.');
        }
    });
}

// Analytics tracking (optional)
function trackEvent(eventName, properties = {}) {
    console.log(`📊 Event: ${eventName}`, properties);
    
    // Example: Google Analytics integration
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', eventName, properties);
    // }
}

// Track important interactions
document.addEventListener('click', (e) => {
    if (e.target.matches('a[href*="linkedin"]')) {
        trackEvent('linkedin_click');
    } else if (e.target.matches('a[href*="github"]')) {
        trackEvent('github_click');
    } else if (e.target.closest('button[onclick*="downloadResume"]')) {
        trackEvent('resume_download');
    } else if (e.target.closest('button[onclick*="showContactModal"]')) {
        trackEvent('contact_modal_open');
    }
});

// Initialize performance monitoring
initPerformanceMonitoring();

// Console welcome message
console.log('%c👩‍💻 Welcome to Sonal Singh\'s Portfolio!', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%cFeel free to explore and reach out for opportunities!', 'color: #10b981; font-size: 14px;');
console.log('%cKeyboard shortcuts: Ctrl+H (Home), Ctrl+C (Contact), Esc (Close modals)', 'color: #f59e0b; font-size: 12px;');

// Export functions for global access (if needed)
window.portfolioApp = {
    showContactModal,
    hideContactModal,
    showSkillInfo: window.showSkillInfo,
    downloadResume: window.downloadResume,
    trackEvent
};