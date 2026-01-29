import { useState, useEffect, useCallback } from 'react';
import { discoverTV, TV_SORT_OPTIONS } from '../services/tmdb';
import MovieCard from '../components/MovieCard';
import { Tv, ChevronDown, Loader } from 'lucide-react';

export default function Series() {
    const [series, setSeries] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [sortBy, setSortBy] = useState('popularity.desc');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState(null);

    // Fetch series
    const fetchSeries = useCallback(async (pageNum, sort, append = false) => {
        try {
            if (append) {
                setLoadingMore(true);
            } else {
                setLoading(true);
                setSeries([]);
            }

            const res = await discoverTV(pageNum, sort);
            const seriesWithType = res.results.map(s => ({ ...s, type: 'tv' }));

            if (append) {
                setSeries(prev => [...prev, ...seriesWithType]);
            } else {
                setSeries(seriesWithType);
            }
            setTotalPages(res.total_pages);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }, []);

    // Initial load and sort change
    useEffect(() => {
        setPage(1);
        fetchSeries(1, sortBy);
    }, [sortBy, fetchSeries]);

    // Load more
    const loadMore = () => {
        if (page < totalPages && !loadingMore) {
            const nextPage = page + 1;
            setPage(nextPage);
            fetchSeries(nextPage, sortBy, true);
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
    }, [page, totalPages, loadingMore]);

    const currentSortLabel = TV_SORT_OPTIONS.find(opt => opt.value === sortBy)?.label;

    return (
        <div className="min-h-screen">
            {/* Header Section */}
            <div className="bg-[var(--bg-primary)] border-b border-[var(--border-color)]">
                <div className="w-full max-w-[1800px] mx-auto px-4 sm:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Tv className="w-6 h-6 text-[var(--accent-watched)]" />
                            <h1 className="text-xl sm:text-2xl font-bold text-white">
                                Web Series
                            </h1>
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-white transition-colors text-sm"
                            >
                                <span>{currentSortLabel}</span>
                                <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isDropdownOpen && (
                                <>
                                    <div
                                        className="fixed inset-0 z-40"
                                        onClick={() => setIsDropdownOpen(false)}
                                    />
                                    <div className="absolute right-0 mt-2 w-48 rounded-lg bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xl z-50 overflow-hidden">
                                        {TV_SORT_OPTIONS.map((option) => (
                                            <button
                                                key={option.value}
                                                onClick={() => {
                                                    setSortBy(option.value);
                                                    setIsDropdownOpen(false);
                                                }}
                                                className={`w-full text-left px-4 py-3 text-sm transition-colors border-b border-white/5 last:border-0 ${sortBy === option.value
                                                    ? 'bg-[var(--accent-watched)]/10 text-[var(--accent-watched)]'
                                                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-white'
                                                    }`}
                                            >
                                                {option.label}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="px-4 sm:px-8 py-6">
                <div className="w-full max-w-[1800px] mx-auto">
                    {loading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader className="w-8 h-8 text-[var(--accent-watched)] animate-spin" />
                            <span className="ml-3 text-[var(--text-secondary)]">Loading series...</span>
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-red-500 mb-2">Error loading series</p>
                            <p className="text-[var(--text-muted)] text-sm">{error}</p>
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 2xl:grid-cols-8 gap-3 sm:gap-4 md:gap-6">
                                {series.map((item) => (
                                    <MovieCard key={item.id} movie={item} />
                                ))}
                            </div>
                            {/* Load More Indicator */}
                            {loadingMore && (
                                <div className="flex items-center justify-center py-8">
                                    <Loader className="w-6 h-6 text-[var(--accent-watched)] animate-spin" />
                                    <span className="ml-2 text-[var(--text-secondary)] text-sm">Loading more...</span>
                                </div>
                            )}

                            {/* End of Results */}
                            {page >= totalPages && series.length > 0 && (
                                <p className="text-center text-[var(--text-muted)] py-8 text-sm">
                                    You've reached the end
                                </p>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
