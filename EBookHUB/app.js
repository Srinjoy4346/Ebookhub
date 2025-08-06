// app.js - Complete Frontend EBookHub Application with Mock Data and Full Functionality

// Global Variables
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let allBooks = [];
let categories = [];
let userLibrary = JSON.parse(localStorage.getItem('userLibrary')) || {
    purchased: [],
    wishlist: [],
    currentlyReading: []
};

// Mock Data - Real Book Information
const mockBooks = [
    {
        id: 1,
        title: "The Seven Moons of Maali Almeida",
        author: "Shehan Karunatilaka",
        category: "Fiction",
        price: 16.99,
        originalPrice: 24.99,
        rating: 4.3,
        ratingCount: 2847,
        pages: 416,
        publisher: "Sort of Books",
        year: 2022,
        description: "Winner of the 2022 Booker Prize. In 1990s Colombo, photographer Maali Almeida has been killed and finds himself in a celestial visa office. He has seven moons to contact the living and lead them to a hidden cache of photographs that will expose the truth about Sri Lanka's brutal civil war.",
        tags: ["Booker Prize", "Dark Comedy", "Sri Lanka", "Photography", "War", "Magical Realism"],
        coverColor: "linear-gradient(135deg, #667eea, #764ba2)",
        downloadCount: 15420,
        isTrending: true,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 2,
        title: "Tomorrow, and Tomorrow, and Tomorrow",
        author: "Gabrielle Zevin",
        category: "Fiction",
        price: 18.99,
        originalPrice: 27.99,
        rating: 4.5,
        ratingCount: 4156,
        pages: 416,
        publisher: "Knopf",
        year: 2022,
        description: "A dazzling and intricately imagined novel about friendship, art, time, love, and what it means to be human in a world where human and digital experiences overlap. Following friends Sam and Sadie as they create revolutionary video games.",
        tags: ["Gaming", "Friendship", "Technology", "Love", "Art", "Contemporary"],
        coverColor: "linear-gradient(135deg, #f093fb, #f5576c)",
        downloadCount: 23150,
        isTrending: true,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 3,
        title: "The Atlas Six",
        author: "Olivie Blake",
        category: "Fantasy",
        price: 17.99,
        originalPrice: 26.99,
        rating: 4.2,
        ratingCount: 3876,
        pages: 464,
        publisher: "Tor Books",
        year: 2022,
        description: "The Alexandrian Society is a secret organization of magical academicians, the best in the world. Only six are chosen each decade. When candidates are recruited, they are told they must spend one year together before five are initiated—and one is eliminated.",
        tags: ["Dark Academia", "Magic", "Competition", "Secret Society", "Young Adult"],
        coverColor: "linear-gradient(135deg, #4facfe, #00f2fe)",
        downloadCount: 19830,
        isTrending: true,
        isPopular: false,
        isFeatured: false
    },
    {
        id: 4,
        title: "Book Lovers",
        author: "Emily Henry",
        category: "Romance",
        price: 14.99,
        originalPrice: 18.99,
        rating: 4.4,
        ratingCount: 8421,
        pages: 368,
        publisher: "Berkley",
        year: 2022,
        description: "A sharp, witty, and deeply emotional novel about a literary agent who finds herself playing an unexpected role in a real-life love story that feels like the books she represents.",
        tags: ["Literary Agent", "Small Town", "Second Chances", "Publishing", "Contemporary"],
        coverColor: "linear-gradient(135deg, #fa709a, #fee140)",
        downloadCount: 28750,
        isTrending: true,
        isPopular: true,
        isFeatured: false
    },
    {
        id: 5,
        title: "People We Meet on Vacation",
        author: "Emily Henry",
        category: "Romance",
        price: 15.99,
        originalPrice: 17.99,
        rating: 4.3,
        ratingCount: 12567,
        pages: 364,
        publisher: "Berkley",
        year: 2021,
        description: "Two best friends. Ten summer trips. One last chance to fall in love. Poppy and Alex. Alex and Poppy. They have nothing in common except for the fact that they've been best friends since college.",
        tags: ["Best Friends", "Vacation", "Second Chance", "Summer Romance", "Travel"],
        coverColor: "linear-gradient(135deg, #a8edea, #fed6e3)",
        downloadCount: 32140,
        isTrending: false,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 6,
        title: "The Thursday Murder Club",
        author: "Richard Osman",
        category: "Mystery",
        price: 15.99,
        originalPrice: 17.99,
        rating: 4.2,
        ratingCount: 15467,
        pages: 368,
        publisher: "Pamela Dorman Books",
        year: 2020,
        description: "In a peaceful retirement village, four unlikely friends meet weekly to investigate cold cases. But when a local developer is found dead with a mysterious photograph left next to the body, the Thursday Murder Club finds themselves in the middle of their first live case.",
        tags: ["Cozy Mystery", "Elderly Protagonists", "Cold Cases", "Friendship", "British"],
        coverColor: "linear-gradient(135deg, #96fbc4, #f9f586)",
        downloadCount: 21560,
        isTrending: false,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 7,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        category: "Mystery",
        price: 16.99,
        originalPrice: 19.99,
        rating: 4.1,
        ratingCount: 45789,
        pages: 336,
        publisher: "Celadon Books",
        year: 2019,
        description: "Alicia Berenson's life is seemingly perfect. A famous painter married to an in-demand fashion photographer. Then one evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face. And then never speaks another word.",
        tags: ["Psychological Thriller", "Twist Ending", "Mental Health", "Art", "Silence"],
        coverColor: "linear-gradient(135deg, #fbd3e9, #bb377d)",
        downloadCount: 45670,
        isTrending: false,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 8,
        title: "Project Hail Mary",
        author: "Andy Weir",
        category: "Science Fiction",
        price: 18.99,
        originalPrice: 28.99,
        rating: 4.7,
        ratingCount: 23456,
        pages: 496,
        publisher: "Ballantine Books",
        year: 2021,
        description: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Packed with fascinating science, humor, and heart, it's a story of discovery, speculation, and survival.",
        tags: ["Space", "Science", "Humor", "Survival", "First Contact", "Hard Sci-Fi"],
        coverColor: "linear-gradient(135deg, #667eea, #764ba2)",
        downloadCount: 38920,
        isTrending: true,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 9,
        title: "Klara and the Sun",
        author: "Kazuo Ishiguro",
        category: "Science Fiction",
        price: 17.99,
        originalPrice: 26.99,
        rating: 4.2,
        ratingCount: 8456,
        pages: 320,
        publisher: "Knopf",
        year: 2021,
        description: "From the Nobel Prize-winning author comes a luminous meditation on love, loss, and what it means to be human, told from the perspective of Klara, an Artificial Friend with outstanding observational qualities.",
        tags: ["AI", "Literary", "Philosophy", "Nobel Prize Winner", "Human Nature", "Dystopian"],
        coverColor: "linear-gradient(135deg, #81ecec, #74b9ff)",
        downloadCount: 25680,
        isTrending: false,
        isPopular: false,
        isFeatured: true
    },
    {
        id: 10,
        title: "System Design Interview",
        author: "Alex Xu",
        category: "Technology",
        price: 39.99,
        originalPrice: 49.99,
        rating: 4.6,
        ratingCount: 3234,
        pages: 322,
        publisher: "ByteByteGo",
        year: 2020,
        description: "An insider's guide to system design interviews with real examples from Amazon, Google, Microsoft, and other top tech companies. Contains detailed explanations of distributed systems concepts.",
        tags: ["System Design", "Interviews", "Software Engineering", "Scalability", "Distributed Systems"],
        coverColor: "linear-gradient(135deg, #43e97b, #38f9d7)",
        downloadCount: 15670,
        isTrending: false,
        isPopular: true,
        isFeatured: false
    },
    {
        id: 11,
        title: "Clean Architecture",
        author: "Robert C. Martin",
        category: "Technology",
        price: 44.99,
        originalPrice: 54.99,
        rating: 4.4,
        ratingCount: 2987,
        pages: 432,
        publisher: "Prentice Hall",
        year: 2017,
        description: "A craftsman's guide to software structure and design. Building upon the SOLID principles, Uncle Bob reveals the underlying principles of good architecture by examining the evolution of architecture itself.",
        tags: ["Architecture", "Design Patterns", "Clean Code", "Software Craft", "SOLID Principles"],
        coverColor: "linear-gradient(135deg, #fdcb6e, #e17055)",
        downloadCount: 12340,
        isTrending: false,
        isPopular: true,
        isFeatured: false
    },
    {
        id: 12,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Business",
        price: 19.99,
        originalPrice: 27.99,
        rating: 4.8,
        ratingCount: 78765,
        pages: 320,
        publisher: "Avery",
        year: 2018,
        description: "An easy and proven way to build good habits and break bad ones. Tiny changes, remarkable results. No matter your goals, Atomic Habits offers a proven framework for improving—every day.",
        tags: ["Habits", "Productivity", "Self-Improvement", "Behavioral Change", "Success"],
        coverColor: "linear-gradient(135deg, #ffecd2, #fcb69f)",
        downloadCount: 67890,
        isTrending: true,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 13,
        title: "Think Again",
        author: "Adam Grant",
        category: "Business",
        price: 21.99,
        originalPrice: 28.99,
        rating: 4.5,
        ratingCount: 6345,
        pages: 320,
        publisher: "Viking",
        year: 2021,
        description: "The power of knowing what you don't know. Discover the critical art of rethinking: learning to question your beliefs and to know what you don't know, which can position you for success at work and happiness at home.",
        tags: ["Critical Thinking", "Psychology", "Leadership", "Decision Making", "Growth Mindset"],
        coverColor: "linear-gradient(135deg, #f093fb, #f5576c)",
        downloadCount: 23450,
        isTrending: true,
        isPopular: false,
        isFeatured: false
    },
    {
        id: 14,
        title: "Educated",
        author: "Tara Westover",
        category: "Biography",
        price: 18.99,
        originalPrice: 28.99,
        rating: 4.6,
        ratingCount: 45789,
        pages: 334,
        publisher: "Random House",
        year: 2018,
        description: "A powerful memoir about a woman who, kept out of school, leaves her survivalist family and goes on to earn a PhD from Cambridge University. An unforgettable memoir about a young girl who leaves her survivalist family and goes on to earn a PhD from Cambridge University.",
        tags: ["Memoir", "Education", "Family", "Survival", "Transformation", "Inspiring"],
        coverColor: "linear-gradient(135deg, #a8edea, #fed6e3)",
        downloadCount: 43210,
        isTrending: false,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 15,
        title: "Becoming",
        author: "Michelle Obama",
        category: "Biography",
        price: 23.99,
        originalPrice: 32.50,
        rating: 4.7,
        ratingCount: 67432,
        pages: 448,
        publisher: "Crown",
        year: 2018,
        description: "In her memoir, a work of deep reflection and mesmerizing storytelling, Michelle Obama invites readers into her world, chronicling the experiences that have shaped her—from her childhood to her years as First Lady.",
        tags: ["First Lady", "Politics", "Inspiration", "Leadership", "Women's Rights", "America"],
        coverColor: "linear-gradient(135deg, #74b9ff, #0984e3)",
        downloadCount: 51230,
        isTrending: true,
        isPopular: true,
        isFeatured: true
    },
    {
        id: 16,
        title: "Sapiens",
        author: "Yuval Noah Harari",
        category: "History",
        price: 19.99,
        originalPrice: 24.99,
        rating: 4.6,
        ratingCount: 98765,
        pages: 512,
        publisher: "Harper",
        year: 2015,
        description: "From a renowned historian comes a groundbreaking narrative of humanity's creation and evolution that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be 'human.'",
        tags: ["History", "Anthropology", "Evolution", "Society", "Human Nature", "Civilization"],
        coverColor: "linear-gradient(135deg, #fdcb6e, #e17055)",
        downloadCount: 78940,
        isTrending: false,
        isPopular: true,
        isFeatured: true
    }
];

// Category Data with Icons and Colors
const mockCategories = [
    {
        name: 'Fiction',
        icon: 'fa-book',
        color: '#667eea',
        count: 0,
        description: 'Immerse yourself in captivating stories and novels'
    },
    {
        name: 'Romance',
        icon: 'fa-heart',
        color: '#fa709a',
        count: 0,
        description: 'Love stories that will make your heart flutter'
    },
    {
        name: 'Mystery',
        icon: 'fa-user-secret',
        color: '#a8edea',
        count: 0,
        description: 'Thrilling mysteries and suspenseful tales'
    },
    {
        name: 'Fantasy',
        icon: 'fa-dragon',
        color: '#4facfe',
        count: 0,
        description: 'Magical worlds and epic adventures'
    },
    {
        name: 'Science Fiction',
        icon: 'fa-rocket',
        color: '#43e97b',
        count: 0,
        description: 'Futuristic tales and space adventures'
    },
    {
        name: 'Technology',
        icon: 'fa-laptop-code',
        color: '#fdcb6e',
        count: 0,
        description: 'Latest trends and technical knowledge'
    },
    {
        name: 'Business',
        icon: 'fa-briefcase',
        color: '#f093fb',
        count: 0,
        description: 'Grow your career and business skills'
    },
    {
        name: 'Biography',
        icon: 'fa-user',
        color: '#74b9ff',
        count: 0,
        description: 'Life stories of remarkable people'
    },
    {
        name: 'History',
        icon: 'fa-landmark',
        color: '#e17055',
        count: 0,
        description: 'Learn about the past and civilizations'
    }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 EBookHub Application Starting...');
    initializeApp();
});

async function initializeApp() {
    try {
        // Show loading screen
        showLoadingScreen();
        
        // Initialize data
        allBooks = [...mockBooks];
        categories = [...mockCategories];
        
        // Calculate category counts
        calculateCategoryCounts();
        
        // Initialize particles
        initializeParticles();
        
        // Setup event listeners
        setupEventListeners();
        
        // Update UI based on user login status
        updateUI();
        updateWelcomeMessage();
        
        // Load initial content
        loadTrendingBooks();
        loadCategoriesShowcase();
        loadFeaturedBooks();
        
        // Setup animations
        setTimeout(() => {
            setupScrollAnimations();
            setupCustomCursor();
            setupMagneticElements();
            hideLoadingScreen();
        }, 2000);
        
        console.log('✅ EBookHub Application Loaded Successfully');
    } catch (error) {
        console.error('❌ Failed to initialize app:', error);
        hideLoadingScreen();
        showToast('Failed to load the application. Please refresh the page.', 'error');
    }
}

// Loading Screen Functions
function showLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressFill = loadingScreen.querySelector('.progress-fill');
    const progressText = loadingScreen.querySelector('.progress-percentage');
    
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) {
            progress = 100;
            clearInterval(progressInterval);
        }
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${Math.round(progress)}%`;
    }, 100);
}

function hideLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
        loadingScreen.style.display = 'none';
        startMainAnimations();
    }, 800);
}

function startMainAnimations() {
    // Animate hero elements
    const heroElements = document.querySelectorAll('.title-line, .description-line, .highlight-item, .cta-button');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Start typewriter effect
    startTypewriterEffect();
    
    // Animate counters
    animateCounters();
}

// Particles Initialization
function initializeParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 80, density: { enable: true, value_area: 800 } },
                color: { value: "#ffffff" },
                shape: { type: "circle" },
                opacity: { value: 0.1, random: true, anim: { enable: true, speed: 1, opacity_min: 0.05 } },
                size: { value: 3, random: true, anim: { enable: true, speed: 2, size_min: 0.1 } },
                line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.1, width: 1 },
                move: { enable: true, speed: 1, direction: "none", random: false, out_mode: "out" }
            },
            interactivity: {
                detect_on: "canvas",
                events: { onhover: { enable: true, mode: "grab" }, onclick: { enable: true, mode: "push" } },
                modes: { grab: { distance: 140, line_linked: { opacity: 0.3 } }, push: { particles_nb: 4 } }
            }
        });
    }
}

// Event Listeners Setup
function setupEventListeners() {
    // Navigation Links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.getAttribute('href').substring(1);
            showSection(section);
            updateActiveNavLink(e.target);
        });
    });
    
    // Authentication
    document.getElementById('login-btn').addEventListener('click', showAuthModal);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    
    // Auth Tab Switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tab = e.target.dataset.tab;
            switchAuthTab(tab);
        });
    });
    
    // Modal Close
    document.querySelectorAll('[data-close-modal]').forEach(closeBtn => {
        closeBtn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Hamburger Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Search and Filters
    document.getElementById('search-input')?.addEventListener('input', handleSearch);
    document.getElementById('category-filter')?.addEventListener('change', handleCategoryFilter);
    document.getElementById('sort-filter')?.addEventListener('change', handleSort);
    
    // Trending Tabs
    document.querySelectorAll('.trending-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const period = e.target.dataset.period;
            switchTrendingPeriod(period);
        });
    });
    
    // Library Tabs
    document.querySelectorAll('.library-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            switchLibraryTab(tabName);
        });
    });
    
    // Logout
    document.getElementById('logout-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        logout();
    });
    
    // Window Events
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-backdrop')) {
            const modal = e.target.parentElement;
            closeModal(modal);
        }
    });
    
    // Scroll Events
    window.addEventListener('scroll', handleScroll);
}

// Authentication Functions
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Basic validation
    if (!email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    // Mock authentication
    const user = {
        id: Date.now(),
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        email: email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email.split('@')[0])}&background=667eea&color=fff&size=200`,
        joinDate: new Date().toISOString(),
        subscription: {
            plan: 'free',
            isActive: false
        },
        stats: {
            booksRead: Math.floor(Math.random() * 50) + 5,
            readingStreak: Math.floor(Math.random() * 30) + 1,
            monthlyGoal: 5
        }
    };
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    closeAuthModal();
    updateUI();
    updateWelcomeMessage();
    
    showToast(`Welcome back, ${user.name}!`, 'success');
    
    // Load user-specific content
    loadUserLibrary();
}

async function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Basic validation
    if (!name || !email || !password) {
        showToast('Please fill in all fields', 'error');
        return;
    }
    
    if (!agreeTerms) {
        showToast('Please agree to the terms and conditions', 'warning');
        return;
    }
    
    // Mock registration
    const user = {
        id: Date.now(),
        name: name,
        email: email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=667eea&color=fff&size=200`,
        joinDate: new Date().toISOString(),
        subscription: {
            plan: 'free',
            isActive: false
        },
        stats: {
            booksRead: 0,
            readingStreak: 0,
            monthlyGoal: 5
        }
    };
    
    currentUser = user;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    closeAuthModal();
    updateUI();
    updateWelcomeMessage();
    
    showToast(`Welcome to EBookHub, ${user.name}!`, 'success');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUI();
    updateWelcomeMessage();
    showSection('home');
    showToast('You have been logged out successfully.', 'success');
}

// UI Update Functions
function updateUI() {
    const loginBtn = document.getElementById('login-btn');
    const userMenu = document.getElementById('user-menu');
    const libraryLink = document.getElementById('library-link');
    const profileLink = document.getElementById('profile-link');
    
    if (currentUser) {
        loginBtn.style.display = 'none';
        userMenu.style.display = 'block';
        libraryLink.style.display = 'block';
        profileLink.style.display = 'block';
        
        // Update user info
        document.getElementById('user-name').textContent = currentUser.name;
        document.getElementById('user-plan').textContent = currentUser.subscription?.isActive ? 
            `${currentUser.subscription.plan} Plan` : 'Free Plan';
        document.getElementById('user-avatar').src = currentUser.avatar;
    } else {
        loginBtn.style.display = 'block';
        userMenu.style.display = 'none';
        libraryLink.style.display = 'none';
        profileLink.style.display = 'none';
    }
}

function updateWelcomeMessage() {
    const welcomeBack = document.getElementById('welcome-back');
    const joinEbookhub = document.getElementById('join-ebookhub');
    
    if (currentUser) {
        document.getElementById('welcome-user-name').textContent = currentUser.name;
        document.getElementById('books-read').setAttribute('data-target', currentUser.stats.booksRead);
        document.getElementById('reading-streak').setAttribute('data-target', currentUser.stats.readingStreak);
        document.getElementById('monthly-goal').setAttribute('data-target', currentUser.stats.monthlyGoal);
        
        welcomeBack.style.display = 'block';
        joinEbookhub.style.display = 'none';
        
        animateCounters();
    } else {
        welcomeBack.style.display = 'none';
        joinEbookhub.style.display = 'block';
    }
}

// Content Loading Functions
function calculateCategoryCounts() {
    categories.forEach(category => {
        category.count = allBooks.filter(book => book.category === category.name).length;
    });
}

function loadTrendingBooks() {
    const carousel = document.getElementById('trending-carousel');
    const trendingBooks = allBooks.filter(book => book.isTrending).slice(0, 6);
    
    carousel.innerHTML = trendingBooks.map((book, index) => `
        <div class="trending-book-card magnetic" onclick="showBookPreview(${book.id})">
            <div class="book-rank">#${index + 1}</div>
            <div class="book-cover-trending" style="background: ${book.coverColor}">
                <i class="fas ${getCategoryIcon(book.category)}"></i>
                <div class="book-rating">
                    <i class="fas fa-star"></i>
                    <span>${book.rating}</span>
                </div>
            </div>
            <div class="book-info-trending">
                <h4>${book.title}</h4>
                <p class="book-author">by ${book.author}</p>
                <div class="book-meta">
                    <span class="book-category">${book.category}</span>
                    <span class="book-price">$${book.originalPrice > book.price ? book.price : book.originalPrice}</span>
                </div>
                ${book.tags ? `
                    <div class="trending-tags">
                        ${book.tags.slice(0, 2).map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>
            <div class="trending-actions">
                <button class="btn-quick-view magnetic" onclick="event.stopPropagation(); showBookPreview(${book.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-add-library magnetic" onclick="event.stopPropagation(); addToWishlist(${book.id})">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function loadCategoriesShowcase() {
    const grid = document.getElementById('categories-grid');
    const topCategories = categories.slice(0, 6);
    
    grid.innerHTML = topCategories.map(category => `
        <div class="category-card-showcase magnetic" onclick="openCategoryBooks('${category.name}')" style="--category-color: ${category.color}">
            <div class="category-icon-showcase">
                <i class="fas ${category.icon}"></i>
                <div class="icon-glow"></div>
            </div>
            <div class="category-content">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <div class="category-stats">
                    <span class="book-count">${category.count.toLocaleString()} books</span>
                    <i class="fas fa-arrow-right"></i>
                </div>
            </div>
            <div class="category-overlay"></div>
            <div class="card-glow"></div>
        </div>
    `).join('');
}

function loadFeaturedBooks() {
    const featuredBooks = allBooks.filter(book => book.isFeatured).slice(0, 8);
    // This can be used in the explore section
}

// Navigation Functions
function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show requested section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        loadSectionContent(sectionName);
    }
    
    // Update URL hash
    window.location.hash = sectionName;
}

function updateActiveNavLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

async function loadSectionContent(sectionName) {
    switch (sectionName) {
        case 'explore':
            loadExploreContent();
            break;
        case 'trending':
            loadTrendingContent();
            break;
        case 'categories':
            loadCategoriesContent();
            break;
        case 'library':
            if (currentUser) {
                loadLibraryContent();
            } else {
                showAuthModal();
            }
            break;
        case 'profile':
            if (currentUser) {
                loadProfileContent();
            } else {
                showAuthModal();
            }
            break;
    }
}

function loadExploreContent() {
    const categoryFilter = document.getElementById('category-filter');
    const booksGrid = document.getElementById('explore-books-grid');
    
    // Populate category filter
    if (categoryFilter.children.length === 1) { // Only has "All Categories"
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category.name;
            option.textContent = category.name;
            categoryFilter.appendChild(option);
        });
    }
    
    // Load all books initially
    renderBooksGrid(allBooks, booksGrid);
}

function loadTrendingContent() {
    const booksGrid = document.getElementById('trending-books-grid');
    const trendingBooks = allBooks.filter(book => book.isTrending);
    renderBooksGrid(trendingBooks, booksGrid);
}

function loadCategoriesContent() {
    const categoriesGrid = document.getElementById('categories-main-grid');
    
    categoriesGrid.innerHTML = categories.map(category => `
        <div class="category-card magnetic" onclick="filterBooksByCategory('${category.name}')" style="--category-color: ${category.color}">
            <div class="category-icon">
                <i class="fas ${category.icon}"></i>
            </div>
            <div class="category-info">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
                <span class="book-count">${category.count} books</span>
            </div>
        </div>
    `).join('');
}

function loadLibraryContent() {
    if (!currentUser) return;
    
    const purchasedGrid = document.getElementById('purchased-books-grid');
    const wishlistGrid = document.getElementById('wishlist-books-grid');
    const readingGrid = document.getElementById('reading-books-grid');
    
    // Load purchased books
    const purchasedBooks = allBooks.filter(book => 
        userLibrary.purchased.includes(book.id)
    );
    renderBooksGrid(purchasedBooks, purchasedGrid);
    
    // Load wishlist books
    const wishlistBooks = allBooks.filter(book => 
        userLibrary.wishlist.includes(book.id)
    );
    renderBooksGrid(wishlistBooks, wishlistGrid);
    
    // Load currently reading books
    const readingBooks = allBooks.filter(book => 
        userLibrary.currentlyReading.includes(book.id)
    );
    renderBooksGrid(readingBooks, readingGrid);
}

function loadProfileContent() {
    if (!currentUser) return;
    
    // Update profile information
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    document.getElementById('profile-avatar').src = currentUser.avatar;
    document.getElementById('profile-plan-badge').textContent = 
        currentUser.subscription?.isActive ? `${currentUser.subscription.plan} Plan` : 'Free Plan';
    
    // Update stats
    document.getElementById('profile-books-count').textContent = currentUser.stats.booksRead;
    document.getElementById('profile-streak').textContent = currentUser.stats.readingStreak;
    document.getElementById('profile-wishlist-count').textContent = userLibrary.wishlist.length;
    document.getElementById('profile-reading-time').textContent = `${Math.floor(Math.random() * 100)}h`;
    
    // Update reading goal
    const goalPercentage = Math.floor((currentUser.stats.booksRead / currentUser.stats.monthlyGoal) * 100);
    document.getElementById('goal-percentage').textContent = `${Math.min(goalPercentage, 100)}%`;
    document.getElementById('books-this-month').textContent = Math.min(currentUser.stats.booksRead, currentUser.stats.monthlyGoal);
    document.getElementById('monthly-goal-target').textContent = currentUser.stats.monthlyGoal;
}

// Book Grid Rendering
function renderBooksGrid(books, container) {
    if (!container) return;
    
    if (books.length === 0) {
        container.innerHTML = `
            <div class="no-books-message">
                <i class="fas fa-book-open"></i>
                <h3>No books found</h3>
                <p>Try adjusting your search or filters</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = books.map(book => `
        <div class="book-card magnetic" onclick="showBookPreview(${book.id})">
            <div class="book-cover" style="background: ${book.coverColor}">
                <i class="fas ${getCategoryIcon(book.category)}"></i>
                <div class="book-overlay">
                    <button class="quick-action-btn" onclick="event.stopPropagation(); downloadBook(${book.id})">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="quick-action-btn" onclick="event.stopPropagation(); addToWishlist(${book.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="book-info">
                <h4 class="book-title">${book.title}</h4>
                <p class="book-author">by ${book.author}</p>
                <div class="book-rating">
                    <div class="stars">
                        ${generateStars(book.rating)}
                    </div>
                    <span class="rating-text">${book.rating} (${book.ratingCount})</span>
                </div>
                <div class="book-price">
                    <span class="current-price">$${book.price}</span>
                    ${book.originalPrice > book.price ? 
                        `<span class="original-price">$${book.originalPrice}</span>
                         <span class="discount">${Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% off</span>` 
                        : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Book Actions
function showBookPreview(bookId) {
    const book = allBooks.find(b => b.id === bookId);
    if (!book) return;
    
    const modal = document.getElementById('book-preview-modal');
    
    // Update modal content
    document.getElementById('preview-book-cover').style.background = book.coverColor;
    document.getElementById('preview-book-cover').innerHTML = `<i class="fas ${getCategoryIcon(book.category)}"></i>`;
    document.getElementById('preview-book-title').textContent = book.title;
    document.getElementById('preview-book-author').textContent = book.author;
    document.getElementById('preview-book-rating').innerHTML = generateStars(book.rating);
    document.getElementById('preview-rating-count').textContent = `(${book.ratingCount} reviews)`;
    document.getElementById('preview-current-price').textContent = `$${book.price}`;
    
    if (book.originalPrice > book.price) {
        document.getElementById('preview-original-price').textContent = `$${book.originalPrice}`;
        document.getElementById('preview-discount').textContent = `${Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% off`;
        document.getElementById('preview-original-price').style.display = 'inline';
        document.getElementById('preview-discount').style.display = 'inline';
    } else {
        document.getElementById('preview-original-price').style.display = 'none';
        document.getElementById('preview-discount').style.display = 'none';
    }
    
    document.getElementById('preview-category').textContent = book.category;
    document.getElementById('preview-pages').textContent = book.pages;
    document.getElementById('preview-publisher').textContent = book.publisher;
    document.getElementById('preview-year').textContent = book.year;
    document.getElementById('preview-description').textContent = book.description;
    
    // Update tags
    const tagsContainer = document.getElementById('preview-tags');
    if (book.tags) {
        tagsContainer.innerHTML = book.tags.map(tag => 
            `<span class="book-tag">${tag}</span>`
        ).join('');
    }
    
    // Update action buttons
    document.getElementById('preview-download-btn').onclick = () => downloadBook(bookId);
    document.getElementById('preview-wishlist-btn').onclick = () => addToWishlist(bookId);
    
    showModal(modal);
}

function downloadBook(bookId) {
    if (!currentUser) {
        showAuthModal();
        return;
    }
    
    const book = allBooks.find(b => b.id === bookId);
    if (!book) return;
    
    // Add to purchased books
    if (!userLibrary.purchased.includes(bookId)) {
        userLibrary.purchased.push(bookId);
        saveUserLibrary();
    }
    
    // Simulate download
    showToast(`Downloading "${book.title}"...`, 'info');
    
    setTimeout(() => {
        showToast(`"${book.title}" downloaded successfully!`, 'success');
    }, 2000);
}

function addToWishlist(bookId) {
    if (!currentUser) {
        showAuthModal();
        return;
    }
    
    const book = allBooks.find(b => b.id === bookId);
    if (!book) return;
    
    if (userLibrary.wishlist.includes(bookId)) {
        // Remove from wishlist
        userLibrary.wishlist = userLibrary.wishlist.filter(id => id !== bookId);
        showToast(`"${book.title}" removed from wishlist`, 'info');
    } else {
        // Add to wishlist
        userLibrary.wishlist.push(bookId);
        showToast(`"${book.title}" added to wishlist!`, 'success');
    }
    
    saveUserLibrary();
}

// Library Management
function saveUserLibrary() {
    localStorage.setItem('userLibrary', JSON.stringify(userLibrary));
}

function loadUserLibrary() {
    const saved = localStorage.getItem('userLibrary');
    if (saved) {
        userLibrary = JSON.parse(saved);
    }
}

// Search and Filter Functions
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredBooks = allBooks.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm) ||
        book.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
    
    const booksGrid = document.getElementById('explore-books-grid');
    renderBooksGrid(filteredBooks, booksGrid);
}

function handleCategoryFilter(e) {
    const category = e.target.value;
    const filteredBooks = category ? 
        allBooks.filter(book => book.category === category) : 
        allBooks;
    
    const booksGrid = document.getElementById('explore-books-grid');
    renderBooksGrid(filteredBooks, booksGrid);
}

function handleSort(e) {
    const sortBy = e.target.value;
    let sortedBooks = [...allBooks];
    
    switch (sortBy) {
        case 'popularity':
            sortedBooks.sort((a, b) => b.downloadCount - a.downloadCount);
            break;
        case 'rating':
            sortedBooks.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            sortedBooks.sort((a, b) => b.year - a.year);
            break;
        case 'price-low':
            sortedBooks.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedBooks.sort((a, b) => b.price - a.price);
            break;
    }
    
    const booksGrid = document.getElementById('explore-books-grid');
    renderBooksGrid(sortedBooks, booksGrid);
}

// Tab Functions
function switchAuthTab(tab) {
    // Update tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Update forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById(`${tab}-form`).classList.add('active');
}

function switchTrendingPeriod(period) {
    document.querySelectorAll('.trending-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-period="${period}"]`).classList.add('active');
    
    // Filter books based on period (mock implementation)
    let filteredBooks = allBooks.filter(book => book.isTrending);
    
    const booksGrid = document.getElementById('trending-books-grid');
    renderBooksGrid(filteredBooks, booksGrid);
}

function switchLibraryTab(tabName) {
    document.querySelectorAll('.library-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    document.querySelectorAll('.library-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`library-${tabName}`).classList.add('active');
}

// Modal Functions
function showModal(modal) {
    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('show');
    }, 10);
}

function closeModal(modal) {
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300);
}

function showAuthModal() {
    const modal = document.getElementById('auth-modal');
    showModal(modal);
}

function closeAuthModal() {
    const modal = document.getElementById('auth-modal');
    closeModal(modal);
}

function closeBookModal() {
    const modal = document.getElementById('book-preview-modal');
    closeModal(modal);
}

// Animation Functions
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

function setupCustomCursor() {
    const cursor = document.querySelector('.cursor');
    if (!cursor) return;
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.classList.add('active');
    });
    
    const animateCursor = () => {
        const speed = 0.15;
        const currentX = parseFloat(cursor.style.left) || 0;
        const currentY = parseFloat(cursor.style.top) || 0;
        
        cursor.style.left = currentX + (mouseX - currentX) * speed + 'px';
        cursor.style.top = currentY + (mouseY - currentY) * speed + 'px';
        
        requestAnimationFrame(animateCursor);
    };
    animateCursor();
    
    // Cursor hover effects
    document.querySelectorAll('a, button, .magnetic, .book-card').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

function setupMagneticElements() {
    document.querySelectorAll('.magnetic').forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0px, 0px)';
        });
    });
}

function startTypewriterEffect() {
    const typewriterText = document.getElementById('typewriter-text');
    if (!typewriterText) return;
    
    const messages = [
        'Join 1M+ Happy Readers',
        'Discover Amazing Stories',
        'Read Anywhere, Anytime',
        'Premium Digital Library'
    ];
    
    let messageIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    function type() {
        const currentMessage = messages[messageIndex];
        
        if (isDeleting) {
            typewriterText.textContent = currentMessage.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterText.textContent = currentMessage.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = isDeleting ? 50 : 100;
        
        if (!isDeleting && charIndex === currentMessage.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
            typeSpeed = 500; // Pause before next message
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

function animateCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const start = parseInt(counter.textContent) || 0;
        const increment = (target - start) / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
    });
}

// Utility Functions
function getCategoryIcon(category) {
    const icons = {
        'Fiction': 'fa-book',
        'Romance': 'fa-heart',
        'Mystery': 'fa-user-secret',
        'Fantasy': 'fa-dragon',
        'Science Fiction': 'fa-rocket',
        'Technology': 'fa-laptop-code',
        'Business': 'fa-briefcase',
        'Biography': 'fa-user',
        'History': 'fa-landmark'
    };
    return icons[category] || 'fa-book';
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (halfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.nextElementSibling.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function openCategoryBooks(categoryName) {
    showSection('explore');
    
    // Set category filter
    const categoryFilter = document.getElementById('category-filter');
    if (categoryFilter) {
        categoryFilter.value = categoryName;
        handleCategoryFilter({ target: categoryFilter });
    }
}

function filterBooksByCategory(categoryName) {
    showSection('explore');
    openCategoryBooks(categoryName);
}

function handleScroll() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Toast Notification System
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 300);
    }, 4000);
}

