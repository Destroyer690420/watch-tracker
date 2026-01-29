import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowLeft } from 'lucide-react';

export default function SearchBar({ isExpanded, onExpand, onCollapse }) {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);
    const navigate = useNavigate();

    // Focus input when expanded
    useEffect(() => {
        if (isExpanded && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isExpanded]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/search?q=${encodeURIComponent(query.trim())}`);
            setQuery('');
            onCollapse?.();
        }
    };

    const handleClose = () => {
        setQuery('');
        onCollapse?.();
    };

    // Mobile: Just show search icon button
    // Desktop: Always show full search bar
    return (
        <>
            {/* Mobile Search Icon (visible only on mobile when not expanded) */}
            <button
                onClick={onExpand}
                className="sm:hidden p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                aria-label="Open search"
            >
                <Search className="w-5 h-5 text-[var(--text-secondary)]" />
            </button>

            {/* Mobile Expanded Search (full width overlay) */}
            {isExpanded && (
                <div className="sm:hidden fixed inset-x-0 top-0 h-14 z-[60] bg-[var(--bg-secondary)] border-b border-[var(--border-color)] flex items-center px-4 gap-2">
                    <button
                        onClick={handleClose}
                        className="p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                        aria-label="Close search"
                    >
                        <ArrowLeft className="w-5 h-5 text-[var(--text-secondary)]" />
                    </button>

                    <form onSubmit={handleSubmit} className="flex-1">
                        <input
                            ref={inputRef}
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search movies & series..."
                            className="w-full px-4 py-2 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-white placeholder-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-watched)] transition-all"
                        />
                    </form>

                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            className="p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                        >
                            <X className="w-4 h-4 text-[var(--text-muted)]" />
                        </button>
                    )}
                </div>
            )}

            {/* Desktop Search Bar (always visible on desktop) */}
            <form onSubmit={handleSubmit} className="hidden sm:block flex-1 max-w-lg mx-4">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search movies & series..."
                        className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-color)] text-white placeholder-[var(--text-muted)] text-sm focus:outline-none focus:border-[var(--accent-watched)] focus:ring-1 focus:ring-[var(--accent-watched)]/50 transition-all"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/10 transition-colors"
                        >
                            <X className="w-4 h-4 text-[var(--text-muted)]" />
                        </button>
                    )}
                </div>
            </form>
        </>
    );
}
