import { useState, useEffect } from 'react';
import { useMovies } from '../context/MovieContext';
import { getMovieDetails, getTVDetails } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import { Eye, Film, Loader } from 'lucide-react';

export default function Watched() {
    const { watched } = useMovies();
    const [watchedItems, setWatchedItems] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch details for watched items from TMDB
    useEffect(() => {
        const fetchWatchedDetails = async () => {
            if (watched.length === 0) {
                setWatchedItems([]);
                setLoading(false);
                return;
            }

            setLoading(true);

            const items = await Promise.all(
                watched.map(async (watchedItem) => {
                    // Handle both old format (just id) and new format ({id, type})
                    const id = typeof watchedItem === 'object' ? watchedItem.id : watchedItem;
                    const type = typeof watchedItem === 'object' ? watchedItem.type : 'movie';

                    try {
                        if (type === 'tv') {
                            const tv = await getTVDetails(id);
                            return { ...tv, type: 'tv' };
                        } else {
                            const movie = await getMovieDetails(id);
                            return { ...movie, type: 'movie' };
                        }
                    } catch {
                        // If fetch fails, return a placeholder
                        return null;
                    }
                })
            );

            setWatchedItems(items.filter(item => item !== null));
            setLoading(false);
        };

        fetchWatchedDetails();
    }, [watched]);

    return (
        <div className="min-h-screen">
            {/* Header Section */}
            <div className="py-8 px-4 sm:px-8 mb-2">
                <div className="w-full max-w-[1800px] mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <Eye className="w-6 h-6 text-[var(--accent-watched)]" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-white">
                            Your Watched List
                        </h1>
                        {watchedItems.length > 0 && (
                            <span className="text-sm text-[var(--text-muted)]">
                                ({watchedItems.length})
                            </span>
                        )}
                    </div>
                    <p className="text-[var(--text-secondary)]">
                        Keep track of everything you've seen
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
                    ) : watchedItems.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6">
                            {watchedItems.map((item) => (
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
                                No movies watched yet
                            </h2>
                            <p className="text-[var(--text-secondary)] max-w-sm">
                                Go explore and mark your first movie or series as watched!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
