// TMDB API Service
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Get token from environment
const getHeaders = () => ({
    'Authorization': `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
    'Content-Type': 'application/json'
});

// Image URL helpers
export const getImageUrl = (path, size = 'w500') => {
    if (!path) return 'https://placehold.co/300x450/14181c/9ab?text=No+Image';
    return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getBackdropUrl = (path, size = 'w1280') => {
    if (!path) return 'https://placehold.co/1280x720/14181c/9ab?text=No+Image';
    return `${IMAGE_BASE_URL}/${size}${path}`;
};

// Generic fetch helper
const fetchTMDB = async (endpoint, params = {}) => {
    const url = new URL(`${BASE_URL}${endpoint}`);
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            url.searchParams.append(key, value);
        }
    });

    const response = await fetch(url.toString(), {
        method: 'GET',
        headers: getHeaders()
    });

    if (!response.ok) {
        throw new Error(`TMDB API Error: ${response.status}`);
    }

    return response.json();
};

// ============ MOVIE ENDPOINTS ============

// Get now playing movies (for Home page)
export const getNowPlayingMovies = (page = 1) =>
    fetchTMDB('/movie/now_playing', { page, language: 'en-US' });

// Get popular movies
export const getPopularMovies = (page = 1) =>
    fetchTMDB('/movie/popular', { page, language: 'en-US' });

// Get top rated movies
export const getTopRatedMovies = (page = 1) =>
    fetchTMDB('/movie/top_rated', { page, language: 'en-US' });

// Discover movies with sorting
export const discoverMovies = (page = 1, sortBy = 'popularity.desc') =>
    fetchTMDB('/discover/movie', {
        page,
        sort_by: sortBy,
        language: 'en-US',
        include_adult: false
    });

// ============ TV SERIES ENDPOINTS ============

// Get TV series airing today / this week
export const getOnTheAirTV = (page = 1) =>
    fetchTMDB('/tv/on_the_air', { page, language: 'en-US' });

// Get popular TV series
export const getPopularTV = (page = 1) =>
    fetchTMDB('/tv/popular', { page, language: 'en-US' });

// Get top rated TV series
export const getTopRatedTV = (page = 1) =>
    fetchTMDB('/tv/top_rated', { page, language: 'en-US' });

// Discover TV with sorting
export const discoverTV = (page = 1, sortBy = 'popularity.desc') =>
    fetchTMDB('/discover/tv', {
        page,
        sort_by: sortBy,
        language: 'en-US'
    });

// ============ DETAILS ============

// Get movie details
export const getMovieDetails = (movieId) =>
    fetchTMDB(`/movie/${movieId}`, { language: 'en-US' });

// Get TV show details
export const getTVDetails = (tvId) =>
    fetchTMDB(`/tv/${tvId}`, { language: 'en-US' });

// ============ SEARCH ============

// Search movies and TV
export const searchMulti = (query, page = 1) =>
    fetchTMDB('/search/multi', {
        query,
        page,
        language: 'en-US',
        include_adult: false
    });

// ============ RECOMMENDATIONS ============

// Get recommendations based on genre IDs
export const getRecommendedByGenres = (genreIds, type = 'movie', page = 1) =>
    fetchTMDB(`/discover/${type}`, {
        page,
        sort_by: 'popularity.desc',
        with_genres: genreIds.join(','),
        language: 'en-US',
        include_adult: false
    });

// Get genre list for display names
export const getMovieGenres = () =>
    fetchTMDB('/genre/movie/list', { language: 'en-US' });

export const getTVGenres = () =>
    fetchTMDB('/genre/tv/list', { language: 'en-US' });

// ============ SORT OPTIONS ============
export const MOVIE_SORT_OPTIONS = [
    { value: 'popularity.desc', label: 'Popularity' },
    { value: 'vote_average.desc', label: 'Highest Rated' },
    { value: 'primary_release_date.desc', label: 'Release Date' },
    { value: 'revenue.desc', label: 'Revenue' }
];

export const TV_SORT_OPTIONS = [
    { value: 'popularity.desc', label: 'Popularity' },
    { value: 'vote_average.desc', label: 'Highest Rated' },
    { value: 'first_air_date.desc', label: 'Air Date' }
];
