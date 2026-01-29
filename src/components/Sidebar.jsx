import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Home, Film, Tv, Eye, Clock, Sparkles, Clapperboard } from 'lucide-react';
import SearchBar from './SearchBar';

export default function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchExpanded, setIsSearchExpanded] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);
    const closeSidebar = () => setIsOpen(false);

    const navItems = [
        { path: '/', icon: Home, label: 'Home' },
        { path: '/for-you', icon: Sparkles, label: 'For You' },
        { path: '/movies', icon: Film, label: 'Movies' },
        { path: '/series', icon: Tv, label: 'Web Series' },
        { path: '/watch-later', icon: Clock, label: 'Watch Later' },
        { path: '/watched', icon: Eye, label: 'Watched' },
    ];

    return (
        <>
            {/* Fixed Top Header */}
            <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
                <div className="h-full max-w-[1800px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
                    {/* Left: Menu + Logo */}
                    <div className={`flex items-center gap-2 ${isSearchExpanded ? 'sm:flex hidden' : 'flex'}`}>
                        {/* Hamburger Button */}
                        <button
                            onClick={toggleSidebar}
                            className="p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                            aria-label="Toggle menu"
                        >
                            <Menu className="w-5 h-5 text-[var(--text-primary)]" />
                        </button>

                        {/* Logo */}
                        <NavLink to="/" className="flex items-center gap-2">
                            <Clapperboard className="w-5 h-5 text-[var(--accent-watched)]" />
                            <span className="text-lg font-bold tracking-tight text-[var(--text-primary)] hidden xs:block">
                                CineTrack
                            </span>
                        </NavLink>
                    </div>

                    <SearchBar
                        isExpanded={isSearchExpanded}
                        onExpand={() => setIsSearchExpanded(true)}
                        onCollapse={() => setIsSearchExpanded(false)}
                    />

                    {/* Desktop: Spacer to help center the search bar (matches left side width roughly) */}
                    <div className="hidden sm:block w-40" />
                </div>
            </header>

            {/* Sidebar Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
                    onClick={closeSidebar}
                />
            )}

            {/* Slide-out Sidebar */}
            <aside
                className={`fixed top-0 left-0 z-50 h-full w-72 bg-[var(--bg-secondary)] transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                {/* Sidebar Header */}
                <div className="h-14 flex items-center justify-between px-4 border-b border-[var(--border-color)]">
                    <div className="flex items-center gap-2">
                        <Clapperboard className="w-6 h-6 text-[var(--accent-watched)]" />
                        <span className="text-lg font-bold text-[var(--text-primary)]">CineTrack</span>
                    </div>
                    <button
                        onClick={closeSidebar}
                        className="p-2 rounded-lg hover:bg-[var(--bg-hover)] transition-colors"
                        aria-label="Close menu"
                    >
                        <X className="w-5 h-5 text-[var(--text-secondary)]" />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="p-4 space-y-1">
                    {navItems.map(({ path, icon: Icon, label }) => (
                        <NavLink
                            key={path}
                            to={path}
                            onClick={closeSidebar}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                    ? 'bg-[var(--accent-watched)]/20 text-[var(--accent-watched)]'
                                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                                }`
                            }
                        >
                            <Icon className="w-5 h-5" />
                            <span className="font-medium">{label}</span>
                        </NavLink>
                    ))}
                </nav>

                {/* Footer */}
                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[var(--border-color)]">
                    <p className="text-xs text-[var(--text-muted)] text-center">
                        Track your cinema journey
                    </p>
                </div>
            </aside>
        </>
    );
}
