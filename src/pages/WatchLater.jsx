import { useState, useEffect } from 'react';
import { useMovies } from '../context/MovieContext';
import { getMovieDetails, getTVDetails } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import { Clock, Film, Loader } from 'lucide-react';

export default function WatchLater() {
    const { watchLater } = useMovies();
    const [watchLaterItems, setWatchLaterItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch details for watch later items from TMDB
    useEffect(() => {
        const fetchWatchLaterDetails = async () => {
            if (watchLater.length === 0) {
                setWatchLaterItems([]);
                setLoading(false);
                return;
            }

            setLoading(true);

            const items = await Promise.all(
                watchLater.map(async (item) => {
                    const id = typeof item === 'object' ? item.id : item;
                    const type = typeof item === 'object' ? item.type : 'movie';

                    try {
                        if (type === 'tv') {
                            const tv = await getTVDetails(id);
                            return { ...tv, type: 'tv' };
                        } else {
                            const movie = await getMovieDetails(id);
                            return { ...movie, type: 'movie' };
                        }
                    } catch {
                        return null;
                    }
                })
            );

            setWatchLaterItems(items.filter(item => item !== null));
            setLoading(false);
        };

        fetchWatchLaterDetails();
    }, [watchLater]);

    return (
        <div className="min-h-screen">
            {/* Header Section */}
            <div className="py-8 px-4 sm:px-8 mb-2 bg-gradient-to-b from-[var(--bg-secondary)]/50 to-transparent">
                <div className="w-full max-w-[1800px] mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <Clock className="w-6 h-6 text-[var(--accent-watched)]" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-white">
                            Watch Later
                        </h1>
                        {watchLaterItems.length > 0 && (
                            <span className="text-sm text-[var(--text-muted)]">
                                ({watchLaterItems.length})
                            </span>
                        )}
                    </div>
                    <p className="text-[var(--text-secondary)]">
                        Movies and series you want to watch
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="px-4 sm:px-8 pb-8">
                <div className="w-full max-w-[1800px] mx-auto">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader className="w-8 h-8 text-[var(--accent-watched)] animate-spin" />
                            <span className="ml-3 text-[var(--text-secondary)]">Loading your list...</span>
                        </div>
                    ) : watchLaterItems.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6">
                            {watchLaterItems.map((item) => (
                                <MovieCard key={`${item.type}-${item.id}`} movie={item} />
                            ))}
                        </div>
                    ) : (
                        /* Empty State */
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-20 h-20 rounded-full bg-[var(--bg-card)] flex items-center justify-center mb-6">
                                <Film className="w-10 h-10 text-[var(--text-muted)]" />
                            </div>
                            <h2 className="text-xl font-semibold text-white mb-2">
                                Your watch list is empty
                            </h2>
                            <p className="text-[var(--text-secondary)] max-w-sm">
                                Browse movies and add some to watch later!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
