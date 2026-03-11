"use client";

import { Movie, movies as initialMovies } from "./movies";

// ─── Movies Store ────────────────────────────────────────────────────────────

const MOVIES_KEY = "alway_movies";

export function getAdminMovies(): Movie[] {
  if (typeof window === "undefined") return initialMovies;
  try {
    const stored = localStorage.getItem(MOVIES_KEY);
    if (stored) return JSON.parse(stored) as Movie[];
  } catch {
    // ignore
  }
  return initialMovies;
}

export function saveAdminMovies(movies: Movie[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(MOVIES_KEY, JSON.stringify(movies));
}

export function addMovie(movie: Movie): void {
  const movies = getAdminMovies();
  movies.push(movie);
  saveAdminMovies(movies);
}

export function updateMovie(updated: Movie): void {
  const movies = getAdminMovies();
  const idx = movies.findIndex((m) => m.id === updated.id);
  if (idx !== -1) {
    movies[idx] = updated;
    saveAdminMovies(movies);
  }
}

export function deleteMovie(id: string): void {
  const movies = getAdminMovies().filter((m) => m.id !== id);
  saveAdminMovies(movies);
}

// ─── Pricing Store ───────────────────────────────────────────────────────────

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: "month" | "year";
  features: string[];
  highlighted: boolean;
  badge?: string;
}

const DEFAULT_PLANS: PricingPlan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    currency: "USD",
    period: "month",
    features: [
      "Access to 100+ free movies",
      "SD quality (480p)",
      "1 screen at a time",
      "Ad-supported",
    ],
    highlighted: false,
  },
  {
    id: "basic",
    name: "Basic",
    price: 7.99,
    currency: "USD",
    period: "month",
    features: [
      "Access to 5,000+ movies",
      "HD quality (1080p)",
      "2 screens at a time",
      "No ads",
      "Download for offline",
    ],
    highlighted: false,
    badge: "Popular",
  },
  {
    id: "premium",
    name: "Premium",
    price: 14.99,
    currency: "USD",
    period: "month",
    features: [
      "Access to ALL 10,000+ movies",
      "4K Ultra HD + Dolby Atmos",
      "4 screens at a time",
      "No ads",
      "Unlimited downloads",
      "Early access to new releases",
      "Priority support",
    ],
    highlighted: true,
    badge: "Best Value",
  },
];

const PLANS_KEY = "alway_pricing_plans";

export function getAdminPlans(): PricingPlan[] {
  if (typeof window === "undefined") return DEFAULT_PLANS;
  try {
    const stored = localStorage.getItem(PLANS_KEY);
    if (stored) return JSON.parse(stored) as PricingPlan[];
  } catch {
    // ignore
  }
  return DEFAULT_PLANS;
}

export function saveAdminPlans(plans: PricingPlan[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
}
