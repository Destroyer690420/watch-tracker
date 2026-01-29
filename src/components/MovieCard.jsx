import { useMovies } from '../context/MovieContext';
import { getImageUrl } from '../services/tmdb';
import { Eye, Heart } from 'lucide-react';

export default function MovieCard({ movie }) {
    const { openModal, isWatched, isFavorite, getRating } = useMovies();

    const watched = isWatched(movie.id);
    const favorite = isFavorite(movie.id);
    const rating = getRating(movie.id);

    // Handle both movie (title) and TV (name) formats
    const title = movie.title || movie.name;
    const releaseDate = movie.release_date || movie.first_air_date;
    const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';

    // Determine type: TMDB returns media_type for multi-search, or we check for 'name' vs 'title'
    const type = movie.media_type || (movie.name ? 'tv' : 'movie');

    return (
        <div
            onClick={() => openModal({ ...movie, type })}
            className="group relative cursor-pointer overflow-hidden rounded-lg bg-[var(--bg-card)] transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-black/40 active:scale-100"
        >
            {/* Poster Image - 2:3 Aspect Ratio */}
            <div className="relative aspect-[2/3] overflow-hidden">
                <img
                    src={getImageUrl(movie.poster_path)}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Status Indicators */}
                <div className="absolute top-2 right-2 flex flex-col gap-1">
                    {watched && (
                        <div className="w-7 h-7 rounded-full bg-[var(--accent-watched)] flex items-center justify-center shadow-lg">
                            <Eye className="w-4 h-4 text-black" />
                        </div>
                    )}
                    {favorite && (
                        <div className="w-7 h-7 rounded-full bg-[var(--accent-favorite)] flex items-center justify-center shadow-lg">
                            <Heart className="w-4 h-4 text-black fill-black" />
                        </div>
                    )}
                </div>

                {/* Rating Stars (if rated) */}
                {rating > 0 && (
                    <div className="absolute bottom-2 left-2 flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <span
                                key={star}
                                className={`text-sm ${star <= rating ? 'text-[var(--accent-rating)]' : 'text-[var(--text-muted)]'
                                    }`}
                            >
                                ★
                            </span>
                        ))}
                    </div>
                )}

                {/* Type Badge */}
                <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-black/60 text-[var(--text-primary)]">
                    {type === 'tv' ? 'Series' : 'Movie'}
                </div>

                {/* TMDB Rating Badge */}
                {movie.vote_average > 0 && (
                    <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded text-[10px] font-bold bg-black/70 text-[var(--accent-rating)]">
                        ★ {movie.vote_average.toFixed(1)}
                    </div>
                )}

                {/* Title on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-sm font-semibold text-white line-clamp-2 drop-shadow-lg">
                        {title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {year}
                    </p>
                </div>
            </div>
        </div>
    );
}
