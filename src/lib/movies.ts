export interface Movie {
  id: string;
  title: string;
  year: number;
  rating: number;
  duration: string;
  genre: string[];
  description: string;
  director: string;
  cast: string[];
  poster: string;
  backdrop: string;
  featured?: boolean;
  trending?: boolean;
  newRelease?: boolean;
  videoUrl?: string;
}

export const movies: Movie[] = [
  {
    id: "1",
    title: "Cosmic Odyssey",
    year: 2024,
    rating: 8.7,
    duration: "2h 28m",
    genre: ["Sci-Fi", "Adventure", "Drama"],
    description:
      "A breathtaking journey through the cosmos as a crew of astronauts ventures beyond the known universe, discovering ancient civilizations and confronting the mysteries of existence itself.",
    director: "James Cameron",
    cast: ["Chris Evans", "Zoe Saldana", "Oscar Isaac", "Lupita Nyong'o"],
    poster: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1920&h=1080&fit=crop",
    featured: true,
    trending: true,
  },
  {
    id: "2",
    title: "Shadow Protocol",
    year: 2024,
    rating: 7.9,
    duration: "2h 05m",
    genre: ["Action", "Thriller"],
    description:
      "An elite operative uncovers a global conspiracy that threatens to destabilize world governments. Racing against time, she must trust no one as shadows close in from every direction.",
    director: "Christopher Nolan",
    cast: ["Margot Robbie", "Idris Elba", "Tom Hardy"],
    poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1920&h=1080&fit=crop",
    trending: true,
    newRelease: true,
  },
  {
    id: "3",
    title: "The Last Garden",
    year: 2024,
    rating: 8.2,
    duration: "1h 52m",
    genre: ["Drama", "Romance"],
    description:
      "In a post-apocalyptic world where nature has reclaimed civilization, two survivors find love while tending to the last garden on Earth, fighting to preserve hope for humanity.",
    director: "Sofia Coppola",
    cast: ["Florence Pugh", "Timothée Chalamet", "Cate Blanchett"],
    poster: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=1080&fit=crop",
    newRelease: true,
  },
  {
    id: "4",
    title: "Neon Requiem",
    year: 2023,
    rating: 8.5,
    duration: "2h 15m",
    genre: ["Crime", "Neo-Noir", "Thriller"],
    description:
      "A jazz musician in a rain-soaked cyberpunk city becomes entangled in a deadly web of crime and corruption when he witnesses a murder that was never supposed to happen.",
    director: "Denis Villeneuve",
    cast: ["Ryan Gosling", "Ana de Armas", "Mahershala Ali"],
    poster: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1920&h=1080&fit=crop",
    trending: true,
  },
  {
    id: "5",
    title: "Eternal Flame",
    year: 2023,
    rating: 7.6,
    duration: "1h 45m",
    genre: ["Fantasy", "Adventure"],
    description:
      "A young sorceress must journey to the edge of the world to reignite the Eternal Flame before darkness consumes all living things. Along the way, she discovers her true destiny.",
    director: "Guillermo del Toro",
    cast: ["Anya Taylor-Joy", "Pedro Pascal", "Tilda Swinton"],
    poster: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&h=1080&fit=crop",
  },
  {
    id: "6",
    title: "Deep Blue",
    year: 2024,
    rating: 8.0,
    duration: "2h 10m",
    genre: ["Thriller", "Mystery", "Sci-Fi"],
    description:
      "Scientists aboard a deep-sea research station make a terrifying discovery that challenges everything we know about life on Earth. Survival becomes the only mission.",
    director: "Ridley Scott",
    cast: ["Sigourney Weaver", "Michael B. Jordan", "Viola Davis"],
    poster: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1920&h=1080&fit=crop",
    newRelease: true,
    trending: true,
  },
  {
    id: "7",
    title: "Crimson Horizon",
    year: 2023,
    rating: 7.8,
    duration: "1h 58m",
    genre: ["Western", "Action"],
    description:
      "A legendary gunslinger comes out of retirement for one last job — to protect a small frontier town from a ruthless outlaw gang that has terrorized the region for years.",
    director: "Quentin Tarantino",
    cast: ["Brad Pitt", "Charlize Theron", "Denzel Washington"],
    poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
  },
  {
    id: "8",
    title: "Whispers in the Dark",
    year: 2024,
    rating: 8.3,
    duration: "2h 02m",
    genre: ["Horror", "Psychological"],
    description:
      "A family moves into a remote Victorian mansion only to discover it harbors a dark secret that has claimed countless lives. The house wants them to stay — forever.",
    director: "Jordan Peele",
    cast: ["Daniel Kaluuya", "Lupita Nyong'o", "Elisabeth Moss"],
    poster: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=1920&h=1080&fit=crop",
    newRelease: true,
  },
  {
    id: "9",
    title: "The Architect",
    year: 2023,
    rating: 9.0,
    duration: "2h 45m",
    genre: ["Drama", "Biographical"],
    description:
      "The extraordinary true story of a visionary architect who transformed the skylines of cities worldwide while battling personal demons and fighting against a system that sought to silence him.",
    director: "Steven Spielberg",
    cast: ["Cillian Murphy", "Emily Blunt", "Anthony Hopkins"],
    poster: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&h=1080&fit=crop",
    trending: true,
  },
  {
    id: "10",
    title: "Storm Riders",
    year: 2024,
    rating: 7.4,
    duration: "1h 55m",
    genre: ["Action", "Adventure", "Comedy"],
    description:
      "A ragtag team of storm chasers accidentally discovers a government conspiracy while pursuing the most powerful tornado ever recorded across the American heartland.",
    director: "Michael Bay",
    cast: ["Dwayne Johnson", "Priyanka Chopra", "Kevin Hart"],
    poster: "https://images.unsplash.com/photo-1504608524841-42584120d693?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1504608524841-42584120d693?w=1920&h=1080&fit=crop",
    newRelease: true,
  },
  {
    id: "11",
    title: "Midnight Sonata",
    year: 2023,
    rating: 8.6,
    duration: "2h 20m",
    genre: ["Drama", "Music", "Romance"],
    description:
      "A prodigious pianist sacrifices everything for her art, only to find that the music she creates is slowly consuming her soul. A haunting meditation on genius and obsession.",
    director: "Damien Chazelle",
    cast: ["Natalie Portman", "Oscar Isaac", "Rami Malek"],
    poster: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1920&h=1080&fit=crop",
  },
  {
    id: "12",
    title: "Iron Veil",
    year: 2024,
    rating: 7.7,
    duration: "2h 08m",
    genre: ["Action", "Superhero", "Sci-Fi"],
    description:
      "When a brilliant engineer discovers her late father's secret laboratory, she inherits a powerful exosuit and must decide whether to use it to protect the world or pursue revenge.",
    director: "Ryan Coogler",
    cast: ["Zendaya", "John Boyega", "Mahershala Ali"],
    poster: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&h=600&fit=crop",
    backdrop: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=1920&h=1080&fit=crop",
    trending: true,
    newRelease: true,
  },
];

export const genres = [
  "Action",
  "Adventure",
  "Comedy",
  "Crime",
  "Drama",
  "Fantasy",
  "Horror",
  "Mystery",
  "Romance",
  "Sci-Fi",
  "Thriller",
  "Western",
];

export function getMovieById(id: string): Movie | undefined {
  return movies.find((m) => m.id === id);
}

export function getFeaturedMovie(): Movie {
  return movies.find((m) => m.featured) || movies[0];
}

export function getTrendingMovies(): Movie[] {
  return movies.filter((m) => m.trending);
}

export function getNewReleases(): Movie[] {
  return movies.filter((m) => m.newRelease);
}

export function getMoviesByGenre(genre: string): Movie[] {
  return movies.filter((m) => m.genre.includes(genre));
}

export function searchMovies(query: string): Movie[] {
  const q = query.toLowerCase();
  return movies.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      m.genre.some((g) => g.toLowerCase().includes(q)) ||
      m.director.toLowerCase().includes(q) ||
      m.cast.some((c) => c.toLowerCase().includes(q))
  );
}
