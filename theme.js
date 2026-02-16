/* ========================================
   NYC TRAVEL GALLERY - JAVASCRIPT
   All Interactive Features
   ======================================== */

// ========================================
// GLOBAL VARIABLES
// ========================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxLocation = document.getElementById('lightbox-location');
const closeBtn = document.querySelector('.lightbox-close');
const prevBtn = document.querySelector('.lightbox-prev');
const nextBtn = document.querySelector('.lightbox-next');

let currentImageIndex = 0;
let visibleItems = [];

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Page loaded! Initializing...');
    initNavigation();
    initGallery();
    initLightbox();
    
    // Wait a bit for DOM to be fully ready
    setTimeout(() => {
        initGames();
        console.log('✅ Games initialized!');
    }, 100);
    
    initSmoothScroll();
    initContactForm();
});

// ========================================
// NAVIGATION
// ========================================

function initNavigation() {
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
}

// ========================================
// SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// GALLERY FUNCTIONALITY
// ========================================

function initGallery() {
    // Add animation indexes
    galleryItems.forEach((item, index) => {
        item.style.setProperty('--item-index', index);
    });

    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter items
            filterGallery(filter);
        });
    });

    updateVisibleItems();
}

function filterGallery(category) {
    galleryItems.forEach(item => {
        item.style.animation = 'none';
    });

    void document.body.offsetHeight;

    let visibleIndex = 0;
    
    galleryItems.forEach((item) => {
        const itemCategory = item.dataset.category;
        
        if (category === 'all' || itemCategory === category) {
            item.classList.remove('hidden');
            item.style.display = 'block';
            item.style.setProperty('--item-index', visibleIndex);
            item.style.animation = `fadeInItem 0.6s ease-out forwards ${visibleIndex * 0.05}s`;
            visibleIndex++;
        } else {
            item.style.animation = 'fadeOut 0.3s ease-out forwards';
            setTimeout(() => {
                item.classList.add('hidden');
                item.style.display = 'none';
            }, 300);
        }
    });

    setTimeout(() => {
        updateVisibleItems();
    }, 400);
}

function updateVisibleItems() {
    visibleItems = Array.from(galleryItems).filter(item => 
        !item.classList.contains('hidden')
    );
}

// ========================================
// LIGHTBOX FUNCTIONALITY
// ========================================

function initLightbox() {
    galleryItems.forEach((item, index) => {
        const imageWrapper = item.querySelector('.image-wrapper');
        imageWrapper.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    prevBtn.addEventListener('click', showPreviousImage);
    nextBtn.addEventListener('click', showNextImage);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPreviousImage();
        if (e.key === 'ArrowRight') showNextImage();
    });
}

function openLightbox(index) {
    const actualItem = galleryItems[index];
    currentImageIndex = visibleItems.indexOf(actualItem);
    
    if (currentImageIndex === -1) {
        currentImageIndex = 0;
    }
    
    displayLightboxImage(currentImageIndex);
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function displayLightboxImage(index) {
    if (visibleItems.length === 0) return;
    
    if (index < 0) {
        index = visibleItems.length - 1;
    } else if (index >= visibleItems.length) {
        index = 0;
    }
    
    currentImageIndex = index;
    const item = visibleItems[index];
    const img = item.querySelector('img');
    const title = item.querySelector('.image-title');
    const location = item.querySelector('.image-location');
    
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = title.textContent;
    lightboxLocation.textContent = location.textContent;
}

function showPreviousImage() {
    displayLightboxImage(currentImageIndex - 1);
}

function showNextImage() {
    displayLightboxImage(currentImageIndex + 1);
}

// ========================================
// GAMES FUNCTIONALITY
// ========================================

function initGames() {
    initLibertyGlow();
    initTrivia();
    initFunFacts();
    initLandmarkGuess();
}

// Game 1: Statue of Liberty Glow
function initLibertyGlow() {
    const libertyBtn = document.getElementById('libertyBtn');
    const libertyStatue = document.getElementById('libertyStatue');
    const libertyStatus = document.getElementById('libertyStatus');
    
    console.log('Liberty Button:', libertyBtn);
    console.log('Liberty Statue:', libertyStatue);
    console.log('Liberty Status:', libertyStatus);
    
    if (!libertyBtn || !libertyStatue || !libertyStatus) {
        console.error('❌ Liberty game elements not found!');
        return;
    }
    
    let isGlowing = false;

    libertyBtn.addEventListener('click', () => {
        console.log('🔆 Liberty button clicked!');
        
        if (!isGlowing) {
            libertyStatue.classList.add('glowing');
            libertyStatus.textContent = '✨ The Statue of Liberty is glowing! ✨';
            libertyStatus.style.color = '#fbbf24';
            libertyBtn.textContent = '🌙 Turn Off Glow';
            isGlowing = true;
            console.log('✨ Glow ON');
        } else {
            libertyStatue.classList.remove('glowing');
            libertyStatus.textContent = 'Click the button to make it glow again!';
            libertyStatus.style.color = '#1e3a8a';
            libertyBtn.textContent = '🔆 Click to Glow';
            isGlowing = false;
            console.log('🌙 Glow OFF');
        }
    });
    
    console.log('✅ Liberty Glow initialized!');
}

// Game 2: NYC Trivia
function initTrivia() {
    const triviaButtons = document.querySelectorAll('.trivia-btn');
    const triviaResult = document.getElementById('triviaResult');
    
    console.log('Trivia Buttons:', triviaButtons.length);
    console.log('Trivia Result:', triviaResult);
    
    if (triviaButtons.length === 0 || !triviaResult) {
        console.error('❌ Trivia game elements not found!');
        return;
    }
    
    let answered = false;

    triviaButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (answered) return;

            const answer = button.dataset.answer;
            console.log('Trivia clicked:', answer);
            
            if (answer === 'correct') {
                button.classList.add('correct');
                triviaResult.textContent = '🎉 Correct! NYC is indeed "The Big Apple"!';
                triviaResult.style.color = '#10b981';
            } else {
                button.classList.add('wrong');
                triviaResult.textContent = '❌ Oops! Try again or see the correct answer!';
                triviaResult.style.color = '#ef4444';
                
                // Show correct answer after 1 second
                setTimeout(() => {
                    triviaButtons.forEach(btn => {
                        if (btn.dataset.answer === 'correct') {
                            btn.classList.add('correct');
                        }
                    });
                }, 1000);
            }
            
            answered = true;
            
            // Reset after 3 seconds
            setTimeout(() => {
                triviaButtons.forEach(btn => {
                    btn.classList.remove('correct', 'wrong');
                });
                triviaResult.textContent = '';
                answered = false;
            }, 3000);
        });
    });
    
    console.log('✅ Trivia initialized!');
}

// Game 3: Fun Facts
function initFunFacts() {
    const factBtn = document.getElementById('factBtn');
    const factDisplay = document.getElementById('factDisplay');
    
    console.log('Fact Button:', factBtn);
    console.log('Fact Display:', factDisplay);
    
    if (!factBtn || !factDisplay) {
        console.error('❌ Fun facts elements not found!');
        return;
    }
    
    const facts = [
        '🗽 The Statue of Liberty was a gift from France in 1886!',
        '🌳 Central Park has 843 acres - that\'s bigger than Monaco!',
        '🚇 NYC Subway has 472 stations - the most in the world!',
        '🏙️ Over 800 languages are spoken in New York City!',
        '🍕 New Yorkers eat approximately 120,000 pounds of pizza daily!',
        '🌉 Brooklyn Bridge took 14 years to build (1869-1883)!',
        '📺 Times Square is named after the New York Times newspaper!',
        '🏢 Empire State Building has 102 floors and 1,860 steps!',
        '🎭 Broadway has 41 professional theaters!',
        '🌆 NYC has over 8 million residents from every country!'
    ];

    factBtn.addEventListener('click', () => {
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        factDisplay.textContent = randomFact;
        factDisplay.style.animation = 'none';
        setTimeout(() => {
            factDisplay.style.animation = 'fadeInUp 0.5s ease-out';
        }, 10);
        console.log('📚 Fact shown:', randomFact);
    });
    
    console.log('✅ Fun Facts initialized!');
}

// Game 4: Landmark Guess
function initLandmarkGuess() {
    const guessBtn = document.getElementById('guessBtn');
    const landmarkGuess = document.getElementById('landmarkGuess');
    const guessResult = document.getElementById('guessResult');
    const mysteryLandmark = document.getElementById('mysteryLandmark');
    
    console.log('Guess Button:', guessBtn);
    console.log('Landmark Input:', landmarkGuess);
    console.log('Guess Result:', guessResult);
    console.log('Mystery Landmark:', mysteryLandmark);
    
    if (!guessBtn || !landmarkGuess || !guessResult || !mysteryLandmark) {
        console.error('❌ Landmark guess elements not found!');
        return;
    }
    
    const landmarks = [
        {
            img: 'https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?w=400&h=300&fit=crop',
            name: 'brooklyn bridge',
            hint: 'This iconic suspension bridge connects Manhattan and Brooklyn!'
        },
        {
            img: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400&h=300&fit=crop',
            name: 'statue of liberty',
            hint: 'A symbol of freedom given by France!'
        },
        {
            img: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=400&h=300&fit=crop',
            name: 'times square',
            hint: 'The most visited tourist attraction in the world!'
        }
    ];
    
    let currentLandmark = landmarks[0];

    function loadRandomLandmark() {
        currentLandmark = landmarks[Math.floor(Math.random() * landmarks.length)];
        mysteryLandmark.src = currentLandmark.img;
        landmarkGuess.value = '';
        guessResult.textContent = '';
        console.log('🔍 New landmark loaded:', currentLandmark.name);
    }

    guessBtn.addEventListener('click', () => {
        const guess = landmarkGuess.value.toLowerCase().trim();
        
        console.log('Guess submitted:', guess);
        
        if (guess === '') {
            guessResult.textContent = '⚠️ Please type your guess first!';
            guessResult.style.color = '#f59e0b';
            return;
        }
        
        if (guess === currentLandmark.name || guess.includes(currentLandmark.name.split(' ')[0])) {
            guessResult.textContent = '🎉 Correct! You got it!';
            guessResult.style.color = '#10b981';
            
            setTimeout(() => {
                loadRandomLandmark();
                guessResult.textContent = 'Try the next one!';
            }, 2000);
        } else {
            guessResult.textContent = `❌ Not quite! Hint: ${currentLandmark.hint}`;
            guessResult.style.color = '#ef4444';
        }
    });

    // Allow Enter key to submit
    landmarkGuess.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            guessBtn.click();
        }
    });
    
    console.log('✅ Landmark Guess initialized!');
}

// ========================================
// CONTACT FORM
// ========================================

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Show success message
        alert('🗽 Thank you for your message! We\'ll help you plan your perfect NYC trip!');
        
        // Reset form
        contactForm.reset();
    });
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('.about-card, .game-card').forEach(el => {
    observer.observe(el);
});

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================

// Lazy load images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
}, {
    rootMargin: '50px'
});

document.querySelectorAll('.gallery-item img').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║          🗽 NYC TRAVEL GALLERY - WELCOME! 🗽              ║
║                                                           ║
║   Features:                                               ║
║   ✅ Interactive Photo Gallery                            ║
║   ✅ Fun NYC Games                                        ║
║   ✅ Smooth Animations                                    ║
║   ✅ Fully Responsive Design                              ║
║                                                           ║
║   Explore the Big Apple! 🍎                               ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
`);