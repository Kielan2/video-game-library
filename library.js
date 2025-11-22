// RAWG API Configuration
const API_KEY = '9419b0c8bc6047f7a3db1e810d10c0d1'; // Get free API key from https://rawg.io/apidocs
const BASE_URL = 'https://api.rawg.io/api';

// State
let currentPage = 1;
let currentSearch = '';
let currentGenre = '';
let currentPlatform = '';
let currentSort = '-rating';
let isLoading = false;

// Platform Icons Mapping
const platformIcons = {
    'pc': '💻',
    'playstation': '🎮',
    'xbox': '🎮',
    'nintendo': '🎮',
    'mac': '🍎',
    'linux': '🐧',
    'ios': '📱',
    'android': '📱'
};

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Initialize page
window.addEventListener('load', () => {
    initializeAnimations();
    fetchGames();
    setupEventListeners();
});

// Page animations
function initializeAnimations() {
    gsap.from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    gsap.from('.library-title', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });

    gsap.from('.library-subtitle', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
    });

    gsap.from('.search-controls', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.7,
        ease: 'power3.out'
    });
}

// Setup event listeners
function setupEventListeners() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const genreFilter = document.getElementById('genreFilter');
    const platformFilter = document.getElementById('platformFilter');
    const sortFilter = document.getElementById('sortFilter');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const modal = document.getElementById('gameModal');
    const modalClose = document.querySelector('.modal-close');

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    genreFilter.addEventListener('change', handleFilterChange);
    platformFilter.addEventListener('change', handleFilterChange);
    sortFilter.addEventListener('change', handleFilterChange);
    loadMoreBtn.addEventListener('click', loadMoreGames);

    modalClose.addEventListener('click', () => closeModal());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Fetch games from API
async function fetchGames(append = false) {
    if (isLoading) return;
    isLoading = true;

    const loadingSpinner = document.getElementById('loadingSpinner');
    const gamesGrid = document.getElementById('gamesGrid');
    const loadMoreBtn = document.getElementById('loadMoreBtn');

    loadingSpinner.classList.add('active');
    loadMoreBtn.disabled = true;

    try {
        const params = new URLSearchParams({
            page: currentPage,
            page_size: 12,
            ordering: currentSort
        });

        // API key is required - Get free key at https://rawg.io/apidocs
        if (API_KEY && API_KEY !== 'YOUR_API_KEY_HERE') {
            params.append('key', API_KEY);
        } else {
            throw new Error('API key is required. Please add your RAWG API key to library.js');
        }

        if (currentSearch) params.append('search', currentSearch);
        if (currentGenre) params.append('genres', currentGenre);
        if (currentPlatform) params.append('platforms', currentPlatform);

        const response = await fetch(`${BASE_URL}/games?${params}`);
        const data = await response.json();

        if (!append) {
            gamesGrid.innerHTML = '';
        }

        if (data.results && data.results.length > 0) {
            displayGames(data.results);
            loadMoreBtn.style.display = data.next ? 'inline-block' : 'none';
        } else {
            if (!append) {
                gamesGrid.innerHTML = `
                    <div class="empty-state">
                        <h3>No games found</h3>
                        <p>Try adjusting your search or filters</p>
                    </div>
                `;
            }
            loadMoreBtn.style.display = 'none';
        }
    } catch (error) {
        console.error('Error fetching games:', error);
        gamesGrid.innerHTML = `
            <div class="empty-state">
                <h3>Error loading games</h3>
                <p>Please try again later</p>
            </div>
        `;
    } finally {
        loadingSpinner.classList.remove('active');
        loadMoreBtn.disabled = false;
        isLoading = false;
    }
}

// Display games in grid
function displayGames(games) {
    const gamesGrid = document.getElementById('gamesGrid');

    games.forEach((game, index) => {
        const gameCard = createGameCard(game);
        gamesGrid.appendChild(gameCard);

        // Animate card entrance
        gsap.to(gameCard, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out',
            onComplete: () => {
                gameCard.classList.add('visible');
            }
        });
    });
}

// Create game card element
function createGameCard(game) {
    const card = document.createElement('div');
    card.className = 'game-card';

    const rating = game.rating ? game.rating.toFixed(1) : 'N/A';
    const releaseDate = game.released ? new Date(game.released).getFullYear() : 'TBA';
    const platforms = game.platforms ? game.platforms.slice(0, 4) : [];

    card.innerHTML = `
        <img src="${game.background_image || 'https://via.placeholder.com/400x200?text=No+Image'}"
             alt="${game.name}"
             class="game-image"
             loading="lazy">
        <div class="game-info">
            <h3 class="game-title">${game.name}</h3>
            <div class="game-meta">
                <span class="rating">⭐ ${rating}</span>
                <span class="release-date">${releaseDate}</span>
            </div>
            <div class="game-genres">
                ${game.genres ? game.genres.slice(0, 3).map(g =>
                    `<span class="genre-tag">${g.name}</span>`
                ).join('') : ''}
            </div>
            <div class="game-platforms">
                ${platforms.map(p => {
                    const platformName = p.platform.slug.toLowerCase();
                    const icon = getPlatformIcon(platformName);
                    return `<span class="platform-icon" title="${p.platform.name}">${icon}</span>`;
                }).join('')}
            </div>
        </div>
    `;

    card.addEventListener('click', () => openGameModal(game));

    // Hover animation
    card.addEventListener('mouseenter', function() {
        gsap.to(this, {
            y: -10,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    card.addEventListener('mouseleave', function() {
        gsap.to(this, {
            y: 0,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    return card;
}

// Get platform icon
function getPlatformIcon(platformSlug) {
    for (const [key, icon] of Object.entries(platformIcons)) {
        if (platformSlug.includes(key)) {
            return icon;
        }
    }
    return '🎮';
}

// Open game modal
async function openGameModal(game) {
    const modal = document.getElementById('gameModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalRating = document.getElementById('modalRating');
    const modalRelease = document.getElementById('modalRelease');
    const modalGenres = document.getElementById('modalGenres');
    const modalPlatforms = document.getElementById('modalPlatforms');
    const modalDescription = document.getElementById('modalDescription');

    // Fetch detailed game info
    try {
        const apiUrl = API_KEY && API_KEY !== 'YOUR_API_KEY_HERE'
            ? `${BASE_URL}/games/${game.id}?key=${API_KEY}`
            : `${BASE_URL}/games/${game.id}`;
        const response = await fetch(apiUrl);
        const detailedGame = await response.json();

        modalImage.src = detailedGame.background_image || 'https://via.placeholder.com/600x400?text=No+Image';
        modalTitle.textContent = detailedGame.name;
        modalRating.innerHTML = `⭐ ${detailedGame.rating ? detailedGame.rating.toFixed(1) : 'N/A'}`;
        modalRelease.textContent = detailedGame.released || 'TBA';

        modalGenres.innerHTML = detailedGame.genres ?
            detailedGame.genres.map(g => `<span class="genre-tag">${g.name}</span>`).join('') :
            'Various';

        modalPlatforms.innerHTML = detailedGame.platforms ?
            detailedGame.platforms.slice(0, 6).map(p => {
                const icon = getPlatformIcon(p.platform.slug.toLowerCase());
                return `<span class="platform-icon" title="${p.platform.name}">${icon}</span>`;
            }).join('') :
            '🎮';

        // Remove HTML tags from description
        const description = detailedGame.description_raw ||
                          detailedGame.description?.replace(/<[^>]*>/g, '') ||
                          'No description available.';
        modalDescription.textContent = description.slice(0, 500) + (description.length > 500 ? '...' : '');

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Kill any previous animations and animate modal content
        const modalContent = document.querySelector('.modal-content');
        gsap.killTweensOf(modalContent);
        gsap.fromTo(modalContent,
            {
                scale: 0.8,
                opacity: 0
            },
            {
                scale: 1,
                opacity: 1,
                duration: 0.4,
                ease: 'back.out(1.7)',
                clearProps: 'all'
            }
        );
    } catch (error) {
        console.error('Error fetching game details:', error);
    }
}

// Close modal
function closeModal() {
    const modal = document.getElementById('gameModal');
    const modalContent = document.querySelector('.modal-content');

    gsap.killTweensOf(modalContent);
    gsap.to(modalContent, {
        scale: 0.8,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
            gsap.set(modalContent, { clearProps: 'all' });
        }
    });
}

// Handle search
function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    currentSearch = searchInput.value.trim();
    currentPage = 1;
    fetchGames(false);
}

// Handle filter change
function handleFilterChange() {
    const genreFilter = document.getElementById('genreFilter');
    const platformFilter = document.getElementById('platformFilter');
    const sortFilter = document.getElementById('sortFilter');

    currentGenre = genreFilter.value;
    currentPlatform = platformFilter.value;
    currentSort = sortFilter.value;
    currentPage = 1;

    fetchGames(false);
}

// Load more games
function loadMoreGames() {
    currentPage++;
    fetchGames(true);
}

// Button hover animations
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mouseenter', function() {
        gsap.to(this, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });

    button.addEventListener('mouseleave', function() {
        gsap.to(this, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

console.log('🎮 Game Library Loaded!');
console.log('💡 Tip: Get a free API key at https://rawg.io/apidocs for higher rate limits');
