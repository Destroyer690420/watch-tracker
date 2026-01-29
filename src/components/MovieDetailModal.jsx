import { useEffect } from 'react';
import { useMovies } from '../context/MovieContext';
import { getImageUrl, getBackdropUrl } from '../services/tmdb';
import { X, Eye, Heart, Clock, Star } from 'lucide-react';

export default function MovieDetailModal() {
    const {
        selectedMovie,
        closeModal,
        toggleWatched,
        toggleFavorite,
        toggleWatchLater,
        setRating,
        isWatched,
        isFavorite,
        isInWatchLater,
        getRating
    } = useMovies();

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [closeModal]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (selectedMovie) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [selectedMovie]);

    if (!selectedMovie) return null;

    const movie = selectedMovie;
    const title = movie.title || movie.name;
    const releaseDate = movie.release_date || movie.first_air_date;
    const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
    const watched = isWatched(movie.id);
    const favorite = isFavorite(movie.id);
    const inWatchLater = isInWatchLater(movie.id);
    const rating = getRating(movie.id);
    const type = movie.type || movie.media_type || (movie.name ? 'tv' : 'movie');

    return (
        <div
            className="fixed inset-0 z-[100] bg-[#0c0e11] overflow-y-auto"
            onClick={closeModal}
        >
            <div
                className="min-h-full"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Backdrop Image */}
                <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] md:h-[50vh] md:aspect-auto overflow-hidden">
                    <img
                        src={getBackdropUrl(movie.backdrop_path)}
                        alt={title}
                        className="w-full h-full object-cover object-top opacity-60"
                    />
                    {/* Gradient to blend into body */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0e11] via-[#0c0e11]/20 to-transparent" />

                    {/* Close Button */}
                    <button
                        onClick={closeModal}
                        className="fixed top-6 right-6 p-2 rounded-full bg-black/40 hover:bg-white/20 transition-colors z-50 backdrop-blur-md border border-white/10 group"
                        aria-label="Close modal"
                    >
                        <X className="w-6 h-6 text-white/80 group-hover:text-white" />
                    </button>
                </div>

                {/* Content Container */}
                <div className="relative -mt-32 sm:-mt-48 px-4 sm:px-8 pb-12 max-w-6xl mx-auto">
                    <div className="flex flex-col sm:flex-row gap-6">
                        {/* Poster (Floating) */}
                        <div className="flex-shrink-0 -mt-16 sm:-mt-32 z-10">
                            <img
                                src={getImageUrl(movie.poster_path)}
                                alt={title}
                                className="w-32 sm:w-40 md:w-48 aspect-[2/3] rounded-lg shadow-2xl shadow-black/60 object-cover mx-auto sm:mx-0"
                            />
                        </div>

                        {/* Info Section */}
                        <div className="flex-1 pt-4 sm:pt-0">
                            {/* Type Badge & Title */}
                            <div className="mb-5">
                                <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--accent-watched)]/20 text-[var(--accent-watched)] mb-3">
                                    {type === 'tv' ? 'TV Series' : 'Movie'}
                                </span>
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
                                    {title}
                                </h1>

                                {/* Meta Info Row */}
                                <div className="flex flex-wrap items-center gap-3 mt-3 text-sm">
                                    <span className="text-[var(--text-primary)] font-medium">{year}</span>
                                    <span className="text-[var(--text-muted)]">•</span>
                                    <div className="flex items-center gap-1.5">
                                        <Star className="w-4 h-4 text-[var(--accent-rating)] fill-[var(--accent-rating)]" />
                                        <span className="text-[var(--text-primary)] font-medium">{movie.vote_average?.toFixed(1) || 'N/A'}</span>
                                        <span className="text-[var(--text-muted)]">/ 10</span>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons - Icon Pills */}
                            <div className="flex items-center justify-center gap-3 mb-8">
                                {/* Watched Button */}
                                <button
                                    onClick={() => toggleWatched(movie.id, type)}
                                    className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 ${watched
                                        ? 'bg-[var(--accent-watched)] text-black shadow-lg shadow-[var(--accent-watched)]/30'
                                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-white hover:scale-105'
                                        }`}
                                    title={watched ? 'Watched' : 'Mark as Watched'}
                                >
                                    <Eye className="w-5 h-5" />
                                </button>

                                {/* Watch Later Button */}
                                <button
                                    onClick={() => toggleWatchLater(movie.id, type)}
                                    className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 ${inWatchLater
                                        ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-white hover:scale-105'
                                        }`}
                                    title={inWatchLater ? 'In Watch Later' : 'Add to Watch Later'}
                                >
                                    <Clock className="w-5 h-5" />
                                </button>

                                {/* Favorite Button */}
                                <button
                                    onClick={() => toggleFavorite(movie.id, type)}
                                    className={`flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 ${favorite
                                        ? 'bg-[var(--accent-favorite)] text-black shadow-lg shadow-[var(--accent-favorite)]/30'
                                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-white hover:scale-105'
                                        }`}
                                    title={favorite ? 'Favorited' : 'Add to Favorites'}
                                >
                                    <Heart className={`w-5 h-5 ${favorite ? 'fill-black' : ''}`} />
                                </button>
                            </div>

                            {/* Star Rating - Centered */}
                            <div className="flex justify-center mb-8">
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            onClick={() => setRating(movie.id, star === rating ? 0 : star)}
                                            className="p-1 transition-transform hover:scale-125"
                                            aria-label={`Rate ${star} stars`}
                                        >
                                            <Star
                                                className={`w-8 h-8 transition-colors ${star <= rating
                                                    ? 'text-[var(--accent-rating)] fill-[var(--accent-rating)]'
                                                    : 'text-[var(--text-muted)]/50 hover:text-[var(--accent-rating)]'
                                                    }`}
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Overview - Better Typography */}
                            <div className="space-y-3">
                                <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">Overview</h2>
                                <p className="text-[var(--text-primary)]/90 leading-relaxed text-[15px]">
                                    {movie.overview || 'No overview available for this title.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
