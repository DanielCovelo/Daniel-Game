// Base de dados dos jogos atualizados com jogos similares aos solicitados
const gamesDatabase = [
    // MOBA Games (similares ao Dota 2)
    {
        id: 'kingdom-of-pixels',
        title: 'Kingdom of Pixels - 2D MOBA',
        description: 'Desafie seus oponentes neste MOBA 2D único com gráficos pixelados.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'moba',
        tags: ['moba', '2d', 'multiplayer'],
        gameUrl: 'https://spairrow.itch.io/kingdom-of-pixels',
        featured: true
    },
    {
        id: 'league-of-pixels',
        title: 'League of Pixels - 2D MOBA',
        description: 'Desafie seus inimigos local ou online neste MOBA 1vs1!',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'moba',
        tags: ['moba', 'pixels', 'pvp'],
        gameUrl: 'https://daniuu.itch.io/league-of-pixels',
        featured: false
    },
    {
        id: 'foda',
        title: 'FODA - Fight Over Dat Ancient',
        description: 'Lute pelo Ancient neste jogo de cartas gratuito baseado em navegador.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'moba',
        tags: ['moba', 'cartas', 'estratégia'],
        gameUrl: 'https://facadesoftware.itch.io/foda',
        featured: false
    },
    {
        id: 'adversator',
        title: 'Adversator - Browser MOBA',
        description: 'MOBA multiplataforma para navegador e mobile com WebGL.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'moba',
        tags: ['moba', 'webgl', 'multiplayer'],
        gameUrl: 'https://www.adversator.com/',
        featured: false
    },

    // FPS Games (similares ao PUBG)
    {
        id: 'poom',
        title: 'POOM',
        description: 'DOOM reinventado para PICO-8 com gráficos retrô.',
        image: 'https://img.itch.zone/aW1nLzU5NzU5NzEucG5n/315x250%23c/9ypZ7.png',
        category: 'fps',
        tags: ['fps', 'doom', 'retro'],
        gameUrl: 'https://freds72.itch.io/poom',
        featured: true
    },
    {
        id: 'hellbent-uncut',
        title: 'Hellbent: Uncut',
        description: 'Mande-os de volta para o inferno neste FPS de ação.',
        image: 'https://img.itch.zone/aW1nLzEzNzI5NzY4LnBuZw==/315x250%23c/TGNDpp.png',
        category: 'fps',
        tags: ['fps', 'ação', 'inferno'],
        gameUrl: 'https://boiled-goose-games.itch.io/hellbent-uncut',
        featured: false
    },
    {
        id: 'picohot',
        title: 'PICOHOT',
        description: 'Homenagem 8-bit ao shooter mais inovador dos últimos anos.',
        image: 'https://img.itch.zone/aW1nLzU5NzU5NzEucG5n/315x250%23c/9ypZ7.png',
        category: 'fps',
        tags: ['fps', '8bit', 'inovador'],
        gameUrl: 'https://tarkovsky.itch.io/picohot',
        featured: false
    },
    {
        id: 'red-handed',
        title: 'Red Handed',
        description: 'Um jogo stealth onde você precisa ser pego.',
        image: 'https://img.itch.zone/aW1nLzU5NzU5NzEucG5n/315x250%23c/9ypZ7.png',
        category: 'fps',
        tags: ['stealth', 'ação', 'único'],
        gameUrl: 'https://bad-piggy.itch.io/red-handed',
        featured: false
    },

    // Strategy Games (similares ao ARK)
    {
        id: 'galactic-wars',
        title: 'Galactic Wars',
        description: 'Prepare-se para a batalha espacial 8bit final contra alienígenas.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'strategy',
        tags: ['estratégia', 'espaço', '8bit'],
        gameUrl: 'https://idev.games/game/galactic-wars',
        featured: true
    },
    {
        id: 'minimal-tower-defense',
        title: 'Minimal Tower Defense',
        description: 'Jogo de tower defense onde você derrota ondas de Blobs.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'strategy',
        tags: ['tower-defense', 'estratégia', 'minimal'],
        gameUrl: 'https://idev.games/game/minimal-tower-defense',
        featured: false
    },
    {
        id: 'medieval-defense',
        title: 'Medieval Defense',
        description: 'Defenda sua torre medieval contra invasores.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'strategy',
        tags: ['medieval', 'defesa', 'torre'],
        gameUrl: 'https://cdn.htmlgames.com/MedievalDefense/index.html',
        featured: false
    },

    // Adventure Games (similares ao Portal 2)
    {
        id: 'hungry-lamu',
        title: 'Hungry Lamu',
        description: 'Ajude Lamu a encontrar comida para aquele estômago grande!',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'adventure',
        tags: ['aventura', 'fofo', 'comida'],
        gameUrl: 'https://kulu.itch.io/hungry-lamu',
        featured: false
    },
    {
        id: 'break-like-baby',
        title: 'Break Like a Baby',
        description: 'QUEBRE TUDO ANTES QUE ELA TE PEGUE - jogo cooperativo online.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'adventure',
        tags: ['cooperativo', 'multiplayer', 'comédia'],
        gameUrl: 'https://kimya-t.itch.io/break-like-a-baby',
        featured: false
    },

    // Arcade Games (similares ao Clash of Clans - mobile style)
    {
        id: 'fruit-ninja',
        title: 'Fruit Ninja',
        description: 'Quer se tornar um ninja das frutas? Clique nas frutas mas não na bomba!',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'arcade',
        tags: ['frutas', 'ninja', 'clássico'],
        gameUrl: 'https://idev.games/game/fruit-ninja',
        featured: false
    },
    {
        id: 'bubble-shooter',
        title: 'Bubble Shooter',
        description: 'Estoure as bolhas coloridas combinando 3 ou mais da mesma cor.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'arcade',
        tags: ['bolhas', 'match-3', 'clássico'],
        gameUrl: 'https://cdn.htmlgames.com/BubbleShooter/index.html',
        featured: false
    },
    {
        id: 'helicopter-game',
        title: 'Helicopter Game',
        description: 'Voe seu helicóptero através de um mundo gerado proceduralmente.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'arcade',
        tags: ['helicóptero', 'voo', 'clássico'],
        gameUrl: 'https://idev.games/game/helicopter-game',
        featured: false
    },

    // Puzzle Games
    {
        id: 'sudoku-classic',
        title: 'Sudoku Classic',
        description: 'O clássico jogo de Sudoku com diferentes níveis de dificuldade.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'puzzle',
        tags: ['sudoku', 'números', 'lógica'],
        gameUrl: 'https://cdn.htmlgames.com/SudokuClassic/index.html',
        featured: false
    },
    {
        id: 'wood-block-puzzle',
        title: 'Wood Block Puzzle',
        description: 'Complete linhas e colunas com blocos de madeira.',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'puzzle',
        tags: ['blocos', 'madeira', 'tetris'],
        gameUrl: 'https://cdn.htmlgames.com/WoodBlockPuzzle/index.html',
        featured: false
    },
    {
        id: 'minesweepers',
        title: 'MinesWeepers',
        description: 'Desvende a emoção da aventura com nosso jogo de campo minado!',
        image: 'https://img.itch.zone/aW1nLzE0MzI5MzI3LnBuZw==/315x250%23c/uxYNfD.png',
        category: 'puzzle',
        tags: ['campo-minado', 'estratégia', 'clássico'],
        gameUrl: 'https://idev.games/game/minesweepers',
        featured: false
    }
];

// Variáveis globais
let currentFilter = 'all';
let searchTerm = '';
let displayedGames = 8;
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    renderGames();
    updateFavoriteButtons();
    setupSmoothScrolling();
    setupMobileMenu();
}

// Event Listeners
function setupEventListeners() {
    // Pesquisa
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);
    
    // Filtros de categoria
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    
    // Botão carregar mais
    const loadMoreBtn = document.querySelector('.load-more-btn');
    loadMoreBtn.addEventListener('click', loadMoreGames);
    
    // Cards de categoria
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', handleCategoryClick);
    });
    
    // Formulário de contato
    const contactForm = document.querySelector('.contact-form');
    contactForm.addEventListener('submit', handleContactForm);
    
    // Fechar modal com ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeGame();
        }
    });
    
    // Fechar modal clicando fora
    const gameModal = document.getElementById('gameModal');
    gameModal.addEventListener('click', function(e) {
        if (e.target === gameModal) {
            closeGame();
        }
    });
}

// Pesquisa
function handleSearch(e) {
    searchTerm = e.target.value.toLowerCase();
    displayedGames = 8;
    renderGames();
}

// Filtros
function handleFilter(e) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    currentFilter = e.target.dataset.category;
    displayedGames = 8;
    renderGames();
}

// Clique em categoria
function handleCategoryClick(e) {
    const category = e.currentTarget.dataset.category;
    currentFilter = category;
    
    // Atualizar filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => btn.classList.remove('active'));
    const targetFilter = document.querySelector(`[data-category="${category}"]`);
    if (targetFilter) {
        targetFilter.classList.add('active');
    }
    
    // Scroll para seção de jogos
    document.getElementById('all-games').scrollIntoView({ behavior: 'smooth' });
    
    displayedGames = 8;
    renderGames();
}

// Renderizar jogos
function renderGames() {
    const gamesGrid = document.getElementById('gamesGrid');
    const filteredGames = getFilteredGames();
    const gamesToShow = filteredGames.slice(0, displayedGames);
    
    gamesGrid.innerHTML = '';
    
    if (gamesToShow.length === 0) {
        gamesGrid.innerHTML = `
            <div class="no-games">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                <h3>Nenhum jogo encontrado</h3>
                <p>Tente ajustar sua pesquisa ou filtros.</p>
            </div>
        `;
        return;
    }
    
    gamesToShow.forEach(game => {
        const gameCard = createGameCard(game);
        gamesGrid.appendChild(gameCard);
    });
    
    // Mostrar/ocultar botão carregar mais
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (filteredGames.length > displayedGames) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

// Filtrar jogos
function getFilteredGames() {
    return gamesDatabase.filter(game => {
        const matchesCategory = currentFilter === 'all' || game.category === currentFilter;
        const matchesSearch = game.title.toLowerCase().includes(searchTerm) ||
                            game.description.toLowerCase().includes(searchTerm) ||
                            game.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        
        return matchesCategory && matchesSearch;
    });
}

// Criar card do jogo
function createGameCard(game) {
    const gameCard = document.createElement('div');
    gameCard.className = 'game-card';
    gameCard.dataset.gameId = game.id;
    
    const isFavorite = favorites.includes(game.id);
    
    gameCard.innerHTML = `
        <div class="game-image">
            <img src="${game.image}" alt="${game.title}" loading="lazy">
            <div class="game-overlay">
                <button class="play-btn" onclick="openGame('${game.id}')">
                    <i class="fas fa-play"></i>
                    Jogar
                </button>
            </div>
        </div>
        <div class="game-info">
            <h3 class="game-title">${game.title}</h3>
            <p class="game-description">${game.description}</p>
            <div class="game-tags">
                ${game.tags.map(tag => `<span class="game-tag">${tag}</span>`).join('')}
            </div>
            <div class="game-actions">
                <button class="play-btn" onclick="openGame('${game.id}')">
                    <i class="fas fa-play"></i>
                    Jogar Agora
                </button>
                <button class="favorite-btn ${isFavorite ? 'active' : ''}" onclick="toggleFavorite('${game.id}')">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
        </div>
    `;
    
    return gameCard;
}

// Carregar mais jogos
function loadMoreGames() {
    displayedGames += 8;
    renderGames();
}

// Abrir jogo
function openGame(gameId) {
    const game = gamesDatabase.find(g => g.id === gameId);
    if (!game) return;
    
    const modal = document.getElementById('gameModal');
    const gameTitle = document.getElementById('gameTitle');
    const gameFrame = document.getElementById('gameFrame');
    
    gameTitle.textContent = game.title;
    
    // Para jogos do itch.io, abrir em nova aba
    if (game.gameUrl.includes('itch.io')) {
        window.open(game.gameUrl, '_blank');
        return;
    }
    
    // Para outros jogos, usar iframe
    gameFrame.src = game.gameUrl;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Analytics (simulado)
    console.log(`Jogo aberto: ${game.title}`);
}

// Fechar jogo
function closeGame() {
    const modal = document.getElementById('gameModal');
    const gameFrame = document.getElementById('gameFrame');
    
    modal.classList.remove('active');
    gameFrame.src = '';
    document.body.style.overflow = 'auto';
}

// Reiniciar jogo
function restartGame() {
    const gameFrame = document.getElementById('gameFrame');
    const currentSrc = gameFrame.src;
    gameFrame.src = '';
    setTimeout(() => {
        gameFrame.src = currentSrc;
    }, 100);
}

// Tela cheia
function toggleFullscreen() {
    const gameContainer = document.querySelector('.game-container');
    
    if (!document.fullscreenElement) {
        gameContainer.requestFullscreen().catch(err => {
            console.log('Erro ao entrar em tela cheia:', err);
        });
    } else {
        document.exitFullscreen();
    }
}

// Favoritos
function toggleFavorite(gameId) {
    const index = favorites.indexOf(gameId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(gameId);
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateFavoriteButtons();
}

function updateFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(btn => {
        const gameId = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
        if (favorites.includes(gameId)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Menu mobile
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Fechar menu ao clicar em link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Scroll suave
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Altura do navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Navbar ativo baseado no scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Formulário de contato
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = formData.get('name') || e.target.querySelector('input[type="text"]').value;
    const email = formData.get('email') || e.target.querySelector('input[type="email"]').value;
    const message = formData.get('message') || e.target.querySelector('textarea').value;
    
    // Simulação de envio
    const submitBtn = e.target.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Enviando...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = 'Mensagem Enviada!';
        submitBtn.style.background = '#10b981';
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            e.target.reset();
        }, 2000);
    }, 1500);
    
    console.log('Formulário enviado:', { name, email, message });
}

// Animações de entrada
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    const animatedElements = document.querySelectorAll('.game-card, .category-card, .featured-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Inicializar animações após carregamento
window.addEventListener('load', function() {
    setTimeout(observeElements, 500);
});

// Preloader (opcional)
window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// Tratamento de erros de imagem
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><rect width="300" height="200" fill="%23374151"/><text x="150" y="100" text-anchor="middle" fill="%23ffffff" font-family="Arial" font-size="14">Imagem não encontrada</text></svg>';
    }
}, true);

// Performance: Lazy loading para imagens
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    const lazyImages = document.querySelectorAll('img[data-src]');
    lazyImages.forEach(img => imageObserver.observe(img));
}

