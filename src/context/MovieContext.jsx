import { createContext, useContext, useState, useEffect } from 'react';

const MovieContext = createContext(null);

// Load initial state from localStorage
const loadFromStorage = (key, defaultValue) => {
    try {
        const stored = localStorage.getItem(key);
        return stored ? JSON.parse(stored) : defaultValue;
    } catch {
        return defaultValue;
    }
};

export function MovieProvider({ children }) {
    // Store as objects with {id, type} for TMDB lookup
    const [watched, setWatched] = useState(() => loadFromStorage('cinetrack_watched', []));
    const [favorites, setFavorites] = useState(() => loadFromStorage('cinetrack_favorites', []));
    const [watchLater, setWatchLater] = useState(() => loadFromStorage('cinetrack_watchlater', []));
    const [ratings, setRatings] = useState(() => loadFromStorage('cinetrack_ratings', {}));
    const [selectedMovie, setSelectedMovie] = useState(null);

    // Persist to localStorage
    useEffect(() => {
        localStorage.setItem('cinetrack_watched', JSON.stringify(watched));
    }, [watched]);

    useEffect(() => {
        localStorage.setItem('cinetrack_favorites', JSON.stringify(favorites));
    }, [favorites]);

    useEffect(() => {
        localStorage.setItem('cinetrack_watchlater', JSON.stringify(watchLater));
    }, [watchLater]);

    useEffect(() => {
        localStorage.setItem('cinetrack_ratings', JSON.stringify(ratings));
    }, [ratings]);

    // Toggle watched status
    const toggleWatched = (movieId, type = 'movie') => {
        setWatched(prev => {
            const exists = prev.find(item => item.id === movieId);
            if (exists) {
                return prev.filter(item => item.id !== movieId);
            } else {
                return [...prev, { id: movieId, type }];
            }
        });
    };

    // Toggle favorite status
    const toggleFavorite = (movieId, type = 'movie') => {
        setFavorites(prev => {
            const exists = prev.find(item => item.id === movieId);
            if (exists) {
                return prev.filter(item => item.id !== movieId);
            } else {
                return [...prev, { id: movieId, type }];
            }
        });
    };

    // Toggle watch later status
    const toggleWatchLater = (movieId, type = 'movie') => {
        setWatchLater(prev => {
            const exists = prev.find(item => item.id === movieId);
            if (exists) {
                return prev.filter(item => item.id !== movieId);
            } else {
                return [...prev, { id: movieId, type }];
            }
        });
    };

    // Set rating for a movie (1-5 stars)
    const setRating = (movieId, rating) => {
        setRatings(prev => ({
            ...prev,
            [movieId]: rating
        }));
    };

    // Check status helpers
    const isWatched = (movieId) => {
        return watched.some(item =>
            (typeof item === 'object' ? item.id : item) === movieId
        );
    };

    const isFavorite = (movieId) => {
        return favorites.some(item =>
            (typeof item === 'object' ? item.id : item) === movieId
        );
    };

    const isInWatchLater = (movieId) => {
        return watchLater.some(item =>
            (typeof item === 'object' ? item.id : item) === movieId
        );
    };

    const getRating = (movieId) => ratings[movieId] || 0;

    // Modal controls
    const openModal = (movie) => setSelectedMovie(movie);
    const closeModal = () => setSelectedMovie(null);

    return (
        <MovieContext.Provider value={{
            watched,
            favorites,
            watchLater,
            ratings,
            selectedMovie,
            toggleWatched,
            toggleFavorite,
            toggleWatchLater,
            setRating,
            isWatched,
            isFavorite,
            isInWatchLater,
            getRating,
            openModal,
            closeModal
        }}>
            {children}
        </MovieContext.Provider>
    );
}

export function useMovies() {
    const context = useContext(MovieContext);
    if (!context) {
        throw new Error('useMovies must be used within a MovieProvider');
    }
    return context;
}
