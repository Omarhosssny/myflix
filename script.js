// Global Variables
let currentUser = null;
let currentMovieId = null;
let favorites = [];
let movies = [];

// Sample Movie Data (In a real app, this would come from MySQL database)
const sampleMovies = [
    // Action Movies
    {
        id: 'dark-knight',
        title: 'The Dark Knight',
        description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
        genre: 'action',
        year: 2008,
        rating: 9.0,
        image: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
        cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart', 'Michael Caine'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'avengers',
        title: 'The Avengers',
        description: 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.',
        genre: 'action',
        year: 2012,
        rating: 8.0,
        image: 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg',
        cast: ['Robert Downey Jr.', 'Chris Evans', 'Mark Ruffalo', 'Chris Hemsworth'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'john-wick',
        title: 'John Wick',
        description: 'An ex-hit-man comes out of retirement to track down the gangsters that took everything from him.',
        genre: 'action',
        year: 2014,
        rating: 7.4,
        image: 'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg',
        cast: ['Keanu Reeves', 'Michael Nyqvist', 'Alfie Allen', 'Adrianne Palicki'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'mad-max',
        title: 'Mad Max: Fury Road',
        description: 'In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners.',
        genre: 'action',
        year: 2015,
        rating: 8.1,
        image: 'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg',
        cast: ['Tom Hardy', 'Charlize Theron', 'Nicholas Hoult', 'Hugh Keays-Byrne'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'mission-impossible',
        title: 'Mission: Impossible - Fallout',
        description: 'Ethan Hunt and his IMF team, along with some familiar allies, race against time after a mission gone wrong.',
        genre: 'action',
        year: 2018,
        rating: 7.7,
        image: 'https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg',
        cast: ['Tom Cruise', 'Henry Cavill', 'Ving Rhames', 'Simon Pegg'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'matrix',
        title: 'The Matrix',
        description: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
        genre: 'action',
        year: 1999,
        rating: 8.7,
        image: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
        cast: ['Keanu Reeves', 'Laurence Fishburne', 'Carrie-Anne Moss', 'Hugo Weaving'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'die-hard',
        title: 'Die Hard',
        description: 'An NYPD officer tries to save his wife and several others taken hostage by German terrorists during a Christmas party.',
        genre: 'action',
        year: 1988,
        rating: 8.2,
        image: 'https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg',
        cast: ['Bruce Willis', 'Alan Rickman', 'Bonnie Bedelia', 'Reginald VelJohnson'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'gladiator',
        title: 'Gladiator',
        description: 'A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.',
        genre: 'action',
        year: 2000,
        rating: 8.5,
        image: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
        cast: ['Russell Crowe', 'Joaquin Phoenix', 'Connie Nielsen', 'Oliver Reed'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'fast-furious',
        title: 'Fast & Furious 7',
        description: 'Deckard Shaw seeks revenge against Dominic Toretto and his family for the death of his brother.',
        genre: 'action',
        year: 2015,
        rating: 7.1,
        image: 'https://image.tmdb.org/t/p/w500/dCgm7efXDmiABSdWDHBDBx2jwmn.jpg',
        cast: ['Vin Diesel', 'Paul Walker', 'Dwayne Johnson', 'Jason Statham'],
        videoUrl: 'sample-video.mp4'
    },
    
    // Sci-Fi Movies
    {
        id: 'inception',
        title: 'Inception',
        description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        genre: 'scifi',
        year: 2010,
        rating: 8.8,
        image: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
        cast: ['Leonardo DiCaprio', 'Marion Cotillard', 'Tom Hardy', 'Ellen Page'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'interstellar',
        title: 'Interstellar',
        description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        genre: 'scifi',
        year: 2014,
        rating: 8.6,
        image: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
        cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain', 'Michael Caine'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'blade-runner',
        title: 'Blade Runner 2049',
        description: 'Young Blade Runner K\'s discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard.',
        genre: 'scifi',
        year: 2017,
        rating: 8.0,
        image: 'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
        cast: ['Ryan Gosling', 'Harrison Ford', 'Ana de Armas', 'Jared Leto'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'alien',
        title: 'Alien',
        description: 'After a space merchant vessel receives an unknown transmission as a distress call, one of the crew is attacked by a mysterious life form.',
        genre: 'scifi',
        year: 1979,
        rating: 8.4,
        image: 'https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg',
        cast: ['Sigourney Weaver', 'Tom Skerritt', 'John Hurt', 'Veronica Cartwright'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'terminator',
        title: 'Terminator 2: Judgment Day',
        description: 'A cyborg, identical to the one who failed to kill Sarah Connor, must now protect her teenage son John Connor from a more advanced and powerful cyborg.',
        genre: 'scifi',
        year: 1991,
        rating: 8.5,
        image: 'https://image.tmdb.org/t/p/w500/5M0j0B18abtBI5gi2RhfjjurTqb.jpg',
        cast: ['Arnold Schwarzenegger', 'Linda Hamilton', 'Edward Furlong', 'Robert Patrick'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'star-wars',
        title: 'Star Wars: The Empire Strikes Back',
        description: 'After the Rebels are brutally overpowered by the Empire on the ice planet Hoth, Luke Skywalker begins Jedi training with Yoda.',
        genre: 'scifi',
        year: 1980,
        rating: 8.7,
        image: 'https://image.tmdb.org/t/p/w500/2l05cFWJacyIsTpsqSgH0wQXe4V.jpg',
        cast: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher', 'Billy Dee Williams'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'ex-machina',
        title: 'Ex Machina',
        description: 'A young programmer is selected to participate in a ground-breaking experiment in synthetic intelligence by evaluating the human qualities of a highly advanced humanoid A.I.',
        genre: 'scifi',
        year: 2014,
        rating: 7.7,
        image: 'https://image.tmdb.org/t/p/w500/kI7MXVE3dI8tcHWxcLlKXpVr2Sc.jpg',
        cast: ['Domhnall Gleeson', 'Alicia Vikander', 'Oscar Isaac', 'Sonoya Mizuno'],
        videoUrl: 'sample-video.mp4'
    },
    
    // Comedy Movies
    {
        id: 'hangover',
        title: 'The Hangover',
        description: 'Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing.',
        genre: 'comedy',
        year: 2009,
        rating: 7.7,
        image: 'https://image.tmdb.org/t/p/w500/uluhlXqQPOohbq2zkwR2eHTdxnF.jpg',
        cast: ['Bradley Cooper', 'Ed Helms', 'Zach Galifianakis', 'Justin Bartha'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'superbad',
        title: 'Superbad',
        description: 'Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.',
        genre: 'comedy',
        year: 2007,
        rating: 7.6,
        image: 'https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg',
        cast: ['Jonah Hill', 'Michael Cera', 'Christopher Mintz-Plasse', 'Bill Hader'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'step-brothers',
        title: 'Step Brothers',
        description: 'Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.',
        genre: 'comedy',
        year: 2008,
        rating: 6.9,
        image: 'https://image.tmdb.org/t/p/w500/wRR62FG47kNROWFS6jj8ha3dJBt.jpg',
        cast: ['Will Ferrell', 'John C. Reilly', 'Mary Steenburgen', 'Richard Jenkins'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'tropic-thunder',
        title: 'Tropic Thunder',
        description: 'Through a series of freak occurrences, a group of actors shooting a big-budget war movie are forced to become the soldiers they are portraying.',
        genre: 'comedy',
        year: 2008,
        rating: 7.0,
        image: 'https://image.tmdb.org/t/p/w500/zAurB9mNxfYRoVrVjAJJwGV3sPg.jpg',
        cast: ['Ben Stiller', 'Jack Black', 'Robert Downey Jr.', 'Jay Baruchel'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'anchorman',
        title: 'Anchorman: The Legend of Ron Burgundy',
        description: 'Ron Burgundy is San Diego\'s top-rated newsman in the male-dominated broadcasting of the 1970s, but that\'s all about to change for Ron and his cronies when an ambitious woman is hired as a new anchor.',
        genre: 'comedy',
        year: 2004,
        rating: 7.2,
        image: 'https://image.tmdb.org/t/p/w500/1p6iKoJ7xCH5oNKfKj2kPcT1k6A.jpg',
        cast: ['Will Ferrell', 'Christina Applegate', 'Paul Rudd', 'Steve Carell'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'dumb-dumber',
        title: 'Dumb and Dumber',
        description: 'Lloyd and Harry are two men whose stupidity is really indescribable. When Mary, a beautiful woman, loses an important suitcase with money before she leaves for Aspen, the two friends decide to return it to her.',
        genre: 'comedy',
        year: 1994,
        rating: 7.3,
        image: 'https://image.tmdb.org/t/p/w500/4LdpBXiCyGKkR8FGHgjKlphrfUc.jpg',
        cast: ['Jim Carrey', 'Jeff Daniels', 'Lauren Holly', 'Mike Starr'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'zoolander',
        title: 'Zoolander',
        description: 'At the end of his career, a clueless fashion model is brainwashed to kill the Prime Minister of Malaysia.',
        genre: 'comedy',
        year: 2001,
        rating: 6.5,
        image: 'https://image.tmdb.org/t/p/w500/qdrbp60G2uELM4K6vPh7GcIXnf3.jpg',
        cast: ['Ben Stiller', 'Owen Wilson', 'Christine Taylor', 'Will Ferrell'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'wedding-crashers',
        title: 'Wedding Crashers',
        description: 'John and Jeremy are emotional criminals who know how to use a woman\'s hopes and dreams for their own carnal gain.',
        genre: 'comedy',
        year: 2005,
        rating: 7.0,
        image: 'https://image.tmdb.org/t/p/w500/lFM3lk2zVzC1YFnKm0r6LbFPytn.jpg',
        cast: ['Owen Wilson', 'Vince Vaughn', 'Rachel McAdams', 'Isla Fisher'],
        videoUrl: 'sample-video.mp4'
    },
    
    // Drama Movies
    {
        id: 'forrest-gump',
        title: 'Forrest Gump',
        description: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold from the perspective of an Alabama man.',
        genre: 'drama',
        year: 1994,
        rating: 8.8,
        image: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg',
        cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise', 'Sally Field'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'shawshank',
        title: 'The Shawshank Redemption',
        description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
        genre: 'drama',
        year: 1994,
        rating: 9.3,
        image: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
        cast: ['Tim Robbins', 'Morgan Freeman', 'Bob Gunton', 'William Sadler'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'godfather',
        title: 'The Godfather',
        description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
        genre: 'drama',
        year: 1972,
        rating: 9.2,
        image: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
        cast: ['Marlon Brando', 'Al Pacino', 'James Caan', 'Diane Keaton'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'pulp-fiction',
        title: 'Pulp Fiction',
        description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
        genre: 'drama',
        year: 1994,
        rating: 8.9,
        image: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
        cast: ['John Travolta', 'Uma Thurman', 'Samuel L. Jackson', 'Bruce Willis'],
        videoUrl: 'sample-video.mp4'
    },
    {
        id: 'goodfellas',
        title: 'Goodfellas',
        description: 'The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.',
        genre: 'drama',
        year: 1990,
        rating: 8.7,
        image: 'https://image.tmdb.org/t/p/w500/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg',
        cast: ['Robert De Niro', 'Ray Liotta', 'Joe Pesci', 'Lorraine Bracco'],
        videoUrl: 'sample-video.mp4'
    },
];
    movies = [...sampleMovies];
    loadMovies();
    setupEventListeners();
    
    // Check for saved user session
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        updateUserInterface();
    }
    
    // Load favorites
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
        favorites = JSON.parse(savedFavorites);
    }


// Setup Event Listeners
function setupEventListeners() {
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchMovies();
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        const userDropdown = document.getElementById('user-dropdown');
        const userBtn = document.querySelector('.user-btn');
        const hoverCard = document.getElementById('movie-hover-card');
        
        if (!userBtn.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
        
        if (!hoverCard.contains(e.target)) {
            hoverCard.classList.remove('show');
        }
    });
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update navigation active state
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    
    // Load page-specific content
    switch(pageId) {
        case 'home':
            loadMovies();
            break;
        case 'search':
            loadSearchResults();
            break;
        case 'profile':
            loadProfile();
            break;
        case 'movies':
            showPage('search');
            break;
        case 'mylist':
            showPage('profile');
            break;
    }
}

// Load Movies into Categories
function loadMovies() {
    const categories = {
        'trending-movies': movies.slice(0, 12), // Show more trending movies
        'action-movies': movies.filter(m => m.genre === 'action'),
        'comedy-movies': movies.filter(m => m.genre === 'comedy'),
        'drama-movies': movies.filter(m => m.genre === 'drama'),
        'scifi-movies': movies.filter(m => m.genre === 'scifi')
    };
    
    for (const [containerId, movieList] of Object.entries(categories)) {
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = movieList.map(movie => createMovieCard(movie)).join('');
        }
    }
}

// Create Movie Card HTML
function createMovieCard(movie) {
    const isFavorite = favorites.includes(movie.id);
    return `
        <div class="movie-card" 
             data-movie-id="${movie.id}"
             onmouseenter="showMovieHover(event, '${movie.id}')"
             onmouseleave="hideMovieHover()"
             onclick="showMovieDetails('${movie.id}')">
            <img src="${movie.image}" alt="${movie.title}" loading="lazy">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <div class="rating">⭐ ${movie.rating}</div>
            </div>
        </div>
    `;
}

// Movie Hover Functionality
function showMovieHover(event, movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    const hoverCard = document.getElementById('movie-hover-card');
    const hoverTitle = hoverCard.querySelector('.hover-title');
    
    hoverTitle.textContent = movie.title;
    hoverCard.dataset.movieId = movieId;
    
    // Position the hover card
    const rect = event.target.getBoundingClientRect();
    hoverCard.style.left = rect.left + 'px';
    hoverCard.style.top = (rect.bottom + 10) + 'px';
    
    hoverCard.classList.add('show');
    
    // Update favorite button state
    const favoriteBtn = hoverCard.querySelector('.btn-favorite');
    const isFavorite = favorites.includes(movieId);
    favoriteBtn.classList.toggle('active', isFavorite);
}

function hideMovieHover() {
    setTimeout(() => {
        const hoverCard = document.getElementById('movie-hover-card');
        if (!hoverCard.matches(':hover')) {
            hoverCard.classList.remove('show');
        }
    }, 100);
}

function playMovieFromHover() {
    const hoverCard = document.getElementById('movie-hover-card');
    const movieId = hoverCard.dataset.movieId;
    playMovie(movieId);
}

function showDetailsFromHover() {
    const hoverCard = document.getElementById('movie-hover-card');
    const movieId = hoverCard.dataset.movieId;
    showMovieDetails(movieId);
}

// Movie Actions
function playMovie(movieId) {
    currentMovieId = movieId;
    const movie = movies.find(m => m.id === movieId);
    
    if (movie) {
        const videoPlayer = document.getElementById('video-player');
        const videoSource = videoPlayer.querySelector('source');
        
        // In a real app, this would be the actual video URL
        videoSource.src = movie.videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4';
        videoPlayer.load();
        
        showPage('watch');
    }
}

function showMovieDetails(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    const detailsContent = document.getElementById('movie-details-content');
    const isFavorite = favorites.includes(movieId);
    
    detailsContent.innerHTML = `
        <div class="movie-header">
            <div class="movie-poster">
                <img src="${movie.image}" alt="${movie.title}">
            </div>
            <div class="movie-info-details">
                <h1 class="movie-title">${movie.title}</h1>
                <div class="movie-meta">
                    <span>${movie.year}</span>
                    <span>⭐ ${movie.rating}</span>
                    <span>${movie.genre.toUpperCase()}</span>
                </div>
                <p class="movie-description">${movie.description}</p>
                <div class="movie-actions">
                    <button class="btn btn-primary" onclick="playMovie('${movie.id}')">
                        <i class="fas fa-play"></i> Watch Now
                    </button>
                    <button class="btn btn-favorite ${isFavorite ? 'active' : ''}" onclick="toggleFavorite('${movie.id}')">
                        <i class="fas fa-heart"></i> ${isFavorite ? 'Remove' : 'Add to List'}
                    </button>
                </div>
            </div>
        </div>
        <div class="cast-section">
            <h3>Cast</h3>
            <div class="cast-list">
                ${movie.cast.map(actor => `
                    <div class="cast-member">
                        <img src="https://via.placeholder.com/80x80/333/fff?text=${actor.charAt(0)}" alt="${actor}">
                        <p>${actor}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="similar-movies">
            <h3>Similar Movies</h3>
            <div class="movie-slider">
                ${movies.filter(m => m.genre === movie.genre && m.id !== movie.id)
                    .slice(0, 4)
                    .map(m => createMovieCard(m)).join('')}
            </div>
        </div>
    `;
    
    showPage('details');
}

// Favorites Functionality
function toggleFavorite(movieId) {
    if (!currentUser) {
        showNotification('Please login to add favorites', 'error');
        showPage('login');
        return;
    }
    
    const index = favorites.indexOf(movieId);
    if (index === -1) {
        favorites.push(movieId);
        showNotification('Added to favorites', 'success');
    } else {
        favorites.splice(index, 1);
        showNotification('Removed from favorites', 'success');
    }
    
    // Save to localStorage (in a real app, this would be saved to database)
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Update UI
    updateFavoriteButtons();
    if (document.getElementById('profile-page').classList.contains('active')) {
        loadProfile();
    }
}

function updateFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.btn-favorite');
    favoriteButtons.forEach(btn => {
        const movieId = btn.getAttribute('onclick').match(/'([^']+)'/)[1];
        const isFavorite = favorites.includes(movieId);
        btn.classList.toggle('active', isFavorite);
        btn.innerHTML = `<i class="fas fa-heart"></i> ${isFavorite ? 'Remove' : 'Add to List'}`;
    });
}

// Search Functionality
function searchMovies() {
    const query = document.getElementById('search-input').value.trim();
    if (query) {
        showPage('search');
        performSearch(query);
    }
}

function performSearch(query = '') {
    const genreFilter = document.getElementById('genre-filter').value;
    let filteredMovies = movies;
    
    if (query) {
        filteredMovies = filteredMovies.filter(movie => 
            movie.title.toLowerCase().includes(query.toLowerCase()) ||
            movie.description.toLowerCase().includes(query.toLowerCase())
        );
    }
    
    if (genreFilter) {
        filteredMovies = filteredMovies.filter(movie => movie.genre === genreFilter);
    }
    
    const searchResults = document.getElementById('search-results');
    const searchTitle = document.getElementById('search-title');
    
    searchTitle.textContent = query ? `Search Results for "${query}"` : 'All Movies';
    
    if (filteredMovies.length === 0) {
        searchResults.innerHTML = '<p style="text-align: center; color: #999;">No movies found.</p>';
    } else {
        searchResults.innerHTML = filteredMovies.map(movie => createMovieCard(movie)).join('');
    }
}

function filterByGenre() {
    performSearch();
}

function loadSearchResults() {
    performSearch();
}

// Authentication
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation (in a real app, this would authenticate with database)
    if (email && password) {
        currentUser = {
            id: Date.now(),
            name: email.split('@')[0],
            email: email
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserInterface();
        showNotification('Login successful!', 'success');
        showPage('home');
    } else {
        showNotification('Please enter valid credentials', 'error');
    }
}

function handleSignup(event) {
    event.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    // Simple validation (in a real app, this would save to database)
    if (name && email && password) {
        currentUser = {
            id: Date.now(),
            name: name,
            email: email
        };
        
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserInterface();
        showNotification('Account created successfully!', 'success');
        showPage('home');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function logout() {
    currentUser = null;
    favorites = [];
    localStorage.removeItem('currentUser');
    localStorage.removeItem('favorites');
    updateUserInterface();
    showNotification('Logged out successfully', 'success');
    showPage('home');
}

function updateUserInterface() {
    // Update user menu and other UI elements based on login state
    const userDropdown = document.getElementById('user-dropdown');
    if (currentUser) {
        userDropdown.innerHTML = `
            <a href="#" onclick="showPage('profile')">Profile</a>
            <a href="#" onclick="logout()">Logout</a>
        `;
    } else {
        userDropdown.innerHTML = `
            <a href="#" onclick="showPage('login')">Login</a>
            <a href="#" onclick="showPage('signup')">Sign Up</a>
        `;
    }
}

// Profile Page
function loadProfile() {
    if (!currentUser) {
        showPage('login');
        return;
    }
    
    document.getElementById('profile-name').textContent = currentUser.name;
    document.getElementById('profile-email').textContent = currentUser.email;
    
    const favoriteMovies = movies.filter(movie => favorites.includes(movie.id));
    const favoritesList = document.getElementById('favorites-list');
    
    if (favoriteMovies.length === 0) {
        favoritesList.innerHTML = '<p style="text-align: center; color: #999;">No favorite movies yet.</p>';
    } else {
        favoritesList.innerHTML = favoriteMovies.map(movie => createMovieCard(movie)).join('');
    }
}

// User Menu Toggle
function toggleUserMenu() {
    const dropdown = document.getElementById('user-dropdown');
    dropdown.classList.toggle('show');
}

// Mobile Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.toggle('mobile-open');
}

// Utility Functions
function goBack() {
    showPage('home');
}

function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Hide notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Database Schema (MySQL)
const databaseSchema = `
-- MySQL Database Schema for MyFlix

CREATE DATABASE myflix;
USE myflix;

-- Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Movies Table
CREATE TABLE movies (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    genre VARCHAR(50) NOT NULL,
    year INT NOT NULL,
    rating DECIMAL(3,1) DEFAULT 0.0,
    image_url VARCHAR(500),
    video_url VARCHAR(500),
    cast JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Favorites Table
CREATE TABLE favorites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    UNIQUE KEY unique_favorite (user_id, movie_id)
);

-- Ratings Table
CREATE TABLE ratings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    movie_id VARCHAR(50) NOT NULL,
    rating DECIMAL(3,1) NOT NULL CHECK (rating >= 0.0 AND rating <= 10.0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    UNIQUE KEY unique_rating (user_id, movie_id)
);

-- Insert Sample Movies
INSERT INTO movies (id, title, description, genre, year, rating, image_url, cast) VALUES
('dark-knight', 'The Dark Knight', 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.', 'action', 2008, 9.0, 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', '["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Michael Caine"]'),
('avengers', 'The Avengers', 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.', 'action', 2012, 8.0, 'https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', '["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo", "Chris Hemsworth"]'),
('inception', 'Inception', 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', 'scifi', 2010, 8.8, 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg', '["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy", "Ellen Page"]'),
('interstellar', 'Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.', 'scifi', 2014, 8.6, 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', '["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"]');
`;

console.log('MyFlix application initialized successfully!');
console.log('Database schema available in console - check databaseSchema variable');