import { useState, useEffect } from 'react';
import { getNowPlayingMovies, getOnTheAirTV } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import { Sparkles, Loader } from 'lucide-react';

export default function Home() {
    const [movies, setMovies] = useState([]);
    const [tvShows, setTvShows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [moviesRes, tvRes] = await Promise.all([
                    getNowPlayingMovies(),
                    getOnTheAirTV()
                ]);

                // Add type to each item
                const moviesWithType = moviesRes.results.map(m => ({ ...m, type: 'movie' }));
                const tvWithType = tvRes.results.map(t => ({ ...t, type: 'tv' }));

                setMovies(moviesWithType);
                setTvShows(tvWithType);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Combine and shuffle movies and TV shows
    const allContent = [...movies.slice(0, 10), ...tvShows.slice(0, 10)]
        .sort(() => Math.random() - 0.5);

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <div className="relative py-8 px-4 sm:px-8 mb-6 bg-gradient-to-b from-[var(--bg-secondary)]/50 to-transparent">
                <div className="w-full max-w-[1800px] mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <Sparkles className="w-6 h-6 text-[var(--accent-watched)]" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-white">
                            Now Playing & On Air
                        </h1>
                    </div>
                    <p className="text-[var(--text-secondary)]">
                        Latest movies in theaters and TV shows currently airing
                    </p>
                </div>
            </div>

            {/* Content Grid */}
            <div className="px-4 sm:px-8 pb-8">
                <div className="w-full max-w-[1800px] mx-auto">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader className="w-8 h-8 text-[var(--accent-watched)] animate-spin" />
                            <span className="ml-3 text-[var(--text-secondary)]">Loading...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-red-500 mb-2">Error loading content</p>
                            <p className="text-[var(--text-muted)] text-sm">{error}</p>
                        </div>
                    ) : allContent.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6">
                            {allContent.map((item) => (
                                <MovieCard key={`${item.type}-${item.id}`} movie={item} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-[var(--text-muted)] text-lg">
                                No content available. Check back soon!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
