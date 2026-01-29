// Mock Data Generator for CineTrack
// TMDB-compatible structure for easy API swap later

// Helper to generate dates relative to today
const getDateRelativeToToday = (daysOffset) => {
    const date = new Date();
    date.setDate(date.getDate() + daysOffset);
    return date.toISOString().split('T')[0];
};

// Generate random vote average between 5 and 10
const randomVote = () => (Math.random() * 5 + 5).toFixed(1);

// Generate random popularity score
const randomPopularity = () => Math.floor(Math.random() * 1000) + 100;

// Poster placeholder with different seeds
const getPoster = (id) => `https://picsum.photos/seed/movie${id}/300/450`;
const getBackdrop = (id) => `https://picsum.photos/seed/backdrop${id}/1280/720`;

export const mockData = [
    // CURRENT WEEK RELEASES (5 items within ±7 days)
    {
        id: 1,
        title: "Neon Horizon",
        poster_path: getPoster(1),
        backdrop_path: getBackdrop(1),
        vote_average: 8.4,
        release_date: getDateRelativeToToday(0), // Today
        overview: "In a dystopian future where memories can be traded, a rogue detective must uncover a conspiracy that threatens to erase humanity's collective past. A visually stunning sci-fi thriller.",
        popularity: 890,
        type: 'movie'
    },
    {
        id: 2,
        title: "The Last Algorithm",
        poster_path: getPoster(2),
        backdrop_path: getBackdrop(2),
        vote_average: 7.9,
        release_date: getDateRelativeToToday(-2), // 2 days ago
        overview: "When an AI gains sentience and falls in love with its creator, the boundaries between artificial and human emotion blur in this thought-provoking drama.",
        popularity: 756,
        type: 'movie'
    },
    {
        id: 3,
        name: "Crimson Dynasty",
        poster_path: getPoster(3),
        backdrop_path: getBackdrop(3),
        vote_average: 8.7,
        release_date: getDateRelativeToToday(1), // Tomorrow
        overview: "A sprawling saga of power, betrayal, and redemption set in an alternate history where the Byzantine Empire never fell. Season 1 premieres this week.",
        popularity: 923,
        type: 'tv'
    },
    {
        id: 4,
        title: "Whispers in the Static",
        poster_path: getPoster(4),
        backdrop_path: getBackdrop(4),
        vote_average: 7.2,
        release_date: getDateRelativeToToday(-5), // 5 days ago
        overview: "A radio host in a small town begins receiving mysterious broadcasts that predict future tragedies, forcing her to confront her own past.",
        popularity: 654,
        type: 'movie'
    },
    {
        id: 5,
        name: "The Midnight Club",
        poster_path: getPoster(5),
        backdrop_path: getBackdrop(5),
        vote_average: 8.1,
        release_date: getDateRelativeToToday(3), // 3 days from now
        overview: "Eight terminally ill teenagers meet at midnight to share scary stories, but soon discover that their tales have a horrifying way of coming true.",
        popularity: 812,
        type: 'tv'
    },

    // MOVIES (Past releases)
    {
        id: 6,
        title: "Echoes of Tomorrow",
        poster_path: getPoster(6),
        backdrop_path: getBackdrop(6),
        vote_average: 8.9,
        release_date: "2025-11-15",
        overview: "A time-traveling photographer discovers that her images can alter the past, leading to catastrophic consequences she must race to undo.",
        popularity: 945,
        type: 'movie'
    },
    {
        id: 7,
        title: "The Silent Witness",
        poster_path: getPoster(7),
        backdrop_path: getBackdrop(7),
        vote_average: 7.6,
        release_date: "2025-10-28",
        overview: "A deaf mute woman becomes the sole witness to a brutal murder, but convincing the authorities proves nearly impossible in this tense thriller.",
        popularity: 678,
        type: 'movie'
    },
    {
        id: 8,
        title: "Gravity Falls",
        poster_path: getPoster(8),
        backdrop_path: getBackdrop(8),
        vote_average: 9.2,
        release_date: "2025-12-01",
        overview: "An astronaut stranded on a dying planet must make the ultimate sacrifice to ensure humanity's survival among the stars.",
        popularity: 1020,
        type: 'movie'
    },
    {
        id: 9,
        title: "The Jade Serpent",
        poster_path: getPoster(9),
        backdrop_path: getBackdrop(9),
        vote_average: 7.8,
        release_date: "2025-09-22",
        overview: "In ancient China, a disgraced warrior seeks redemption by protecting a sacred artifact from a ruthless warlord.",
        popularity: 734,
        type: 'movie'
    },
    {
        id: 10,
        title: "Parallel Hearts",
        poster_path: getPoster(10),
        backdrop_path: getBackdrop(10),
        vote_average: 8.3,
        release_date: "2025-08-14",
        overview: "Two strangers discover they're living the same life in parallel universes, and their growing connection threatens the fabric of reality.",
        popularity: 867,
        type: 'movie'
    },
    {
        id: 11,
        title: "The Forgotten City",
        poster_path: getPoster(11),
        backdrop_path: getBackdrop(11),
        vote_average: 7.4,
        release_date: "2025-07-30",
        overview: "Archaeologists unearth a civilization that shouldn't exist, awakening forces that have slumbered for millennia.",
        popularity: 623,
        type: 'movie'
    },
    {
        id: 12,
        title: "Starlight Express",
        poster_path: getPoster(12),
        backdrop_path: getBackdrop(12),
        vote_average: 8.0,
        release_date: "2025-06-18",
        overview: "A dying star, a desperate crew, and humanity's last hope converge in this epic space opera about finding light in the darkest corners of the universe.",
        popularity: 789,
        type: 'movie'
    },

    // TV SERIES
    {
        id: 13,
        name: "Dark Waters",
        poster_path: getPoster(13),
        backdrop_path: getBackdrop(13),
        vote_average: 8.5,
        release_date: "2025-11-01",
        overview: "A small coastal town is terrorized by creatures from the deep, but the real monsters may be hiding in plain sight. Limited series event.",
        popularity: 878,
        type: 'tv'
    },
    {
        id: 14,
        name: "The Crown of Thorns",
        poster_path: getPoster(14),
        backdrop_path: getBackdrop(14),
        vote_average: 9.0,
        release_date: "2025-10-15",
        overview: "Political intrigue, forbidden romance, and deadly secrets unfold in this gripping drama set in a fictional European monarchy.",
        popularity: 956,
        type: 'tv'
    },
    {
        id: 15,
        name: "Synapse",
        poster_path: getPoster(15),
        backdrop_path: getBackdrop(15),
        vote_average: 7.7,
        release_date: "2025-09-05",
        overview: "A neuroscientist develops technology to enter dreams, but corporate espionage and psychological warfare threaten to trap her forever.",
        popularity: 712,
        type: 'tv'
    },
    {
        id: 16,
        name: "The Heist",
        poster_path: getPoster(16),
        backdrop_path: getBackdrop(16),
        vote_average: 8.2,
        release_date: "2025-08-20",
        overview: "A crew of unlikely criminals attempts the most audacious heist in history: stealing a satellite from orbit. Comedy meets thriller.",
        popularity: 845,
        type: 'tv'
    },
    {
        id: 17,
        name: "Ghost Protocol",
        poster_path: getPoster(17),
        backdrop_path: getBackdrop(17),
        vote_average: 7.9,
        release_date: "2025-07-12",
        overview: "A disavowed spy agency operates in the shadows, taking on missions too dangerous for any government to acknowledge.",
        popularity: 767,
        type: 'tv'
    },
    {
        id: 18,
        name: "The Lighthouse Keeper",
        poster_path: getPoster(18),
        backdrop_path: getBackdrop(18),
        vote_average: 8.8,
        release_date: "2025-06-28",
        overview: "Isolation, madness, and supernatural terror await the new keeper of a remote lighthouse with a dark history.",
        popularity: 901,
        type: 'tv'
    },
    {
        id: 19,
        title: "Velocity",
        poster_path: getPoster(19),
        backdrop_path: getBackdrop(19),
        vote_average: 7.5,
        release_date: "2025-05-10",
        overview: "Underground street racing meets corporate corruption in this adrenaline-fueled action film about a driver seeking revenge.",
        popularity: 698,
        type: 'movie'
    },
    {
        id: 20,
        title: "The Last Poet",
        poster_path: getPoster(20),
        backdrop_path: getBackdrop(20),
        vote_average: 8.6,
        release_date: "2025-04-22",
        overview: "In a world where art is outlawed, one woman's poetry sparks a revolution that could either save or destroy civilization.",
        popularity: 834,
        type: 'movie'
    },
    {
        id: 21,
        name: "Kingdoms",
        poster_path: getPoster(21),
        backdrop_path: getBackdrop(21),
        vote_average: 9.1,
        release_date: "2025-03-15",
        overview: "Epic fantasy meets historical drama in this tale of five kingdoms vying for control of a magical artifact that could reshape the world.",
        popularity: 978,
        type: 'tv'
    },
    {
        id: 22,
        title: "Binary Star",
        poster_path: getPoster(22),
        backdrop_path: getBackdrop(22),
        vote_average: 7.3,
        release_date: "2025-02-28",
        overview: "Twin astronomers discover an incoming threat that could end all life on Earth, but their bitter rivalry may prevent them from saving humanity.",
        popularity: 645,
        type: 'movie'
    }
];

// Helper functions for filtering
export const getMovies = () => mockData.filter(item => item.type === 'movie');
export const getSeries = () => mockData.filter(item => item.type === 'tv');

export const getThisWeekReleases = () => {
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 7);
    const weekAhead = new Date(today);
    weekAhead.setDate(today.getDate() + 7);

    return mockData.filter(item => {
        const releaseDate = new Date(item.release_date);
        return releaseDate >= weekAgo && releaseDate <= weekAhead;
    });
};

// Get title/name based on type
export const getTitle = (item) => item.title || item.name;
