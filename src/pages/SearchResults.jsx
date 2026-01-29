import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMulti } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import { Search, Loader } from 'lucide-react';

export default function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loadingMore, setLoadingMore] = useState(false);

    // Fetch search results
    useEffect(() => {
        const fetchResults = async () => {
            if (!query.trim()) {
                setResults([]);
                return;
            }

            setLoading(true);
            setError(null);
            setPage(1);

            try {
                const res = await searchMulti(query, 1);
                // Filter to only movies and TV shows
                const filtered = res.results
                    .filter(item => item.media_type === 'movie' || item.media_type === 'tv')
                    .map(item => ({
                        ...item,
                        type: item.media_type
                    }));
                setResults(filtered);
                setTotalPages(res.total_pages);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [query]);

    // Load more results
    const loadMore = async () => {
        if (loadingMore || page >= totalPages) return;

        setLoadingMore(true);
        const nextPage = page + 1;

        try {
            const res = await searchMulti(query, nextPage);
            const filtered = res.results
                .filter(item => item.media_type === 'movie' || item.media_type === 'tv')
                .map(item => ({
                    ...item,
                    type: item.media_type
                }));
            setResults(prev => [...prev, ...filtered]);
            setPage(nextPage);
        } catch (err) {
            console.error('Error loading more:', err);
        } finally {
            setLoadingMore(false);
        }
    };

    // Infinite scroll
    useEffect(() => {
        const handleScroll = () => {
            if (
                window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000 &&
                !loadingMore &&
                page < totalPages
            ) {
                loadMore();
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [page, totalPages, loadingMore, query]);

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="py-8 px-4 sm:px-8 mb-2 bg-gradient-to-b from-[var(--bg-secondary)]/50 to-transparent">
                <div className="w-full max-w-[1800px] mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <Search className="w-6 h-6 text-[var(--accent-watched)]" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-white">
                            Search Results
                        </h1>
                    </div>
                    {query && (
                        <p className="text-[var(--text-secondary)]">
                            Showing results for "<span className="text-white">{query}</span>"
                            {results.length > 0 && ` (${results.length} found)`}
                        </p>
                    )}
                </div>
            </div>

            {/* Results Grid */}
            <div className="px-4 sm:px-8 pb-8">
                <div className="w-full max-w-[1800px] mx-auto">
                    {!query ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-20 h-20 rounded-full bg-[var(--bg-card)] flex items-center justify-center mb-6">
                                <Search className="w-10 h-10 text-[var(--text-muted)]" />
                            </div>
                            <h2 className="text-xl font-semibold text-white mb-2">
                                Search for movies & series
                            </h2>
                            <p className="text-[var(--text-secondary)] max-w-sm">
                                Use the search bar above to find your favorite content
                            </p>
                        </div>
                    ) : loading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader className="w-8 h-8 text-[var(--accent-watched)] animate-spin" />
                            <span className="ml-3 text-[var(--text-secondary)]">Searching...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-red-500 mb-2">Error searching</p>
                            <p className="text-[var(--text-muted)] text-sm">{error}</p>
                        </div>
                    ) : results.length > 0 ? (
                        <>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6">
                                {results.map((item) => (
                                    <MovieCard key={`${item.type}-${item.id}`} movie={item} />
                                ))}
                            </div>

                            {loadingMore && (
                                <div className="flex items-center justify-center py-8">
                                    <Loader className="w-6 h-6 text-[var(--accent-watched)] animate-spin" />
                                    <span className="ml-2 text-[var(--text-secondary)] text-sm">Loading more...</span>
                                </div>
                            )}

                            {page >= totalPages && results.length > 0 && (
                                <p className="text-center text-[var(--text-muted)] py-8 text-sm">
                                    End of results
                                </p>
                            )}
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-20 h-20 rounded-full bg-[var(--bg-card)] flex items-center justify-center mb-6">
                                <Search className="w-10 h-10 text-[var(--text-muted)]" />
                            </div>
                            <h2 className="text-xl font-semibold text-white mb-2">
                                No results found
                            </h2>
                            <p className="text-[var(--text-secondary)] max-w-sm">
                                Try a different search term
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
