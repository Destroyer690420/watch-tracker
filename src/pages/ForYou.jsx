import { useState, useEffect, useMemo } from 'react';
import { useMovies } from '../context/MovieContext';
import {
    getMovieDetails,
    getTVDetails,
    getRecommendedByGenres,
    getMovieGenres,
    getTVGenres
} from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import { Sparkles, Loader, Film } from 'lucide-react';

export default function ForYou() {
    const { watched, favorites, ratings } = useMovies();
    const [recommendations, setRecommendations] = useState([]);
    const [topGenres, setTopGenres] = useState([]);
    const [genreNames, setGenreNames] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Get all user items to analyze
    const userItems = useMemo(() => {
        const all = [...watched, ...favorites];
        // Deduplicate
        const seen = new Set();
        return all.filter(item => {
            const key = `${item.type || 'movie'}-${typeof item === 'object' ? item.id : item}`;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    }, [watched, favorites]);

    // Fetch genre names
    useEffect(() => {
        const fetchGenreNames = async () => {
            try {
                const [movieGenres, tvGenres] = await Promise.all([
                    getMovieGenres(),
                    getTVGenres()
                ]);

                const names = {};
                movieGenres.genres.forEach(g => { names[g.id] = g.name; });
                tvGenres.genres.forEach(g => { names[g.id] = g.name; });
                setGenreNames(names);
            } catch (err) {
                console.error('Error fetching genres:', err);
            }
        };

        fetchGenreNames();
    }, []);

    // Analyze user preferences and get recommendations
    useEffect(() => {
        const analyzeAndRecommend = async () => {
            if (userItems.length === 0) {
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                // Fetch details for all user items to get genre_ids
                const itemDetails = await Promise.all(
                    userItems.slice(0, 20).map(async (item) => {
                        const id = typeof item === 'object' ? item.id : item;
                        const type = typeof item === 'object' ? item.type : 'movie';

                        try {
                            if (type === 'tv') {
                                return await getTVDetails(id);
                            } else {
                                return await getMovieDetails(id);
                            }
                        } catch {
                            return null;
                        }
                    })
                );

                // Count genre occurrences with rating weights
                const genreCounts = {};

                itemDetails.filter(Boolean).forEach(item => {
                    const itemId = item.id;
                    const rating = ratings[itemId] || 3; // Default weight
                    const weight = rating; // 1-5 stars = 1-5 weight

                    const genres = item.genres || [];
                    genres.forEach(genre => {
                        genreCounts[genre.id] = (genreCounts[genre.id] || 0) + weight;
                    });
                });

                // Get top 5 genres
                const sortedGenres = Object.entries(genreCounts)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 5)
                    .map(([id]) => parseInt(id));

                setTopGenres(sortedGenres);

                if (sortedGenres.length === 0) {
                    setRecommendations([]);
                    setLoading(false);
                    return;
                }

                // Fetch recommendations based on top genres
                const [movieRecs, tvRecs] = await Promise.all([
                    getRecommendedByGenres(sortedGenres.slice(0, 3), 'movie', 1),
                    getRecommendedByGenres(sortedGenres.slice(0, 3), 'tv', 1)
                ]);

                // Combine and mark types
                const allRecs = [
                    ...movieRecs.results.slice(0, 10).map(m => ({ ...m, type: 'movie' })),
                    ...tvRecs.results.slice(0, 10).map(t => ({ ...t, type: 'tv' }))
                ];

                // Filter out already watched/favorited
                const watchedIds = new Set(watched.map(w => typeof w === 'object' ? w.id : w));
                const filteredRecs = allRecs.filter(r => !watchedIds.has(r.id));

                // Shuffle for variety
                const shuffled = filteredRecs.sort(() => Math.random() - 0.5);

                setRecommendations(shuffled);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        analyzeAndRecommend();
    }, [userItems, ratings, watched]);

    // Get display names for top genres
    const topGenreNames = topGenres
        .map(id => genreNames[id])
        .filter(Boolean)
        .slice(0, 3);

    return (
        <div className="min-h-screen">
            {/* Header Section */}
            <div className="py-8 px-4 sm:px-8 mb-2 bg-gradient-to-b from-[var(--bg-secondary)]/50 to-transparent">
                <div className="w-full max-w-[1800px] mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <Sparkles className="w-6 h-6 text-[var(--accent-watched)]" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-white">
                            For You
                        </h1>
                    </div>
                    {topGenreNames.length > 0 ? (
                        <p className="text-[var(--text-secondary)]">
                            Based on your love for{' '}
                            <span className="text-[var(--accent-watched)]">
                                {topGenreNames.join(', ')}
                            </span>
                        </p>
                    ) : (
                        <p className="text-[var(--text-secondary)]">
                            Personalized recommendations just for you
                        </p>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="px-4 sm:px-8 pb-8">
                <div className="w-full max-w-[1800px] mx-auto">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader className="w-8 h-8 text-[var(--accent-watched)] animate-spin" />
                            <span className="ml-3 text-[var(--text-secondary)]">Analyzing your taste...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-red-500 mb-2">Error loading recommendations</p>
                            <p className="text-[var(--text-muted)] text-sm">{error}</p>
                        </div>
                    ) : recommendations.length > 0 ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6">
                            {recommendations.map((item) => (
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
                                No recommendations yet
                            </h2>
                            <p className="text-[var(--text-secondary)] max-w-sm">
                                Watch and rate some movies to get personalized recommendations!
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
