const apiKey = '9644b628706e8a20400668a2c23eb2eb'; // Replace with your TMDB API key
const searchBtn = document.getElementById('search-btn');
const movieSearch = document.getElementById('movie-search');
const movieContainer = document.getElementById('movie-container');

// Search movies
searchBtn.addEventListener('click', () => {
    const query = movieSearch.value.trim();
    if(query) fetchMovies(query);
});

// Fetch movies from TMDB API
async function fetchMovies(query) {
    const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&api_key=${apiKey}`);
    const data = await response.json();
    if(data.results) displayMovies(data.results);
    else movieContainer.innerHTML = `<p>No movies found</p>`;
}

// Display movies
function displayMovies(movies) {
    movieContainer.innerHTML = '';
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.classList.add('movie-card');

        movieCard.innerHTML = `
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p>${movie.release_date}</p>
            <div class="rating">
                <label>Rate: </label>
                <input type="number" min="1" max="5" value="${getRating(movie.id) || ''}" id="rate-${movie.id}">
                <button onclick="saveRating(${movie.id})">Save</button>
            </div>
            <div class="comment-box">
                <input type="text" id="comment-${movie.id}" placeholder="Add a comment">
                <button onclick="addComment(${movie.id})">Comment</button>
                <div id="comments-${movie.id}">${getComments(movie.id).map(c => `<p>${c}</p>`).join('')}</div>
            </div>
        `;
        movieContainer.appendChild(movieCard);
    });
}

// Save rating to Local Storage
function saveRating(id) {
    const rating = document.getElementById(`rate-${id}`).value;
    if(rating) localStorage.setItem(`rating-${id}`, rating);
}

// Get rating from Local Storage
function getRating(id) {
    return localStorage.getItem(`rating-${id}`);
}

// Add comment to Local Storage
function addComment(id) {
    const commentInput = document.getElementById(`comment-${id}`);
    const comment = commentInput.value.trim();
    if(comment) {
        let comments = getComments(id);
        comments.push(comment);
        localStorage.setItem(`comments-${id}`, JSON.stringify(comments));
        document.getElementById(`comments-${id}`).innerHTML = comments.map(c => `<p>${c}</p>`).join('');
        commentInput.value = '';
    }
}

// Get comments from Local Storage
function getComments(id) {
    return JSON.parse(localStorage.getItem(`comments-${id}`) || '[]');
}
