import { create } from 'zustand'
import type { Movie } from '../movie'

export type FavoritesStore = {
  favorites: Movie[]
  addFavorite: (movie: Movie) => void
  removeFavorite: (id: number) => void
  isFavorite: (id: number) => boolean
}

export const useFavoritesStore = create<FavoritesStore>()((set, get) => ({
  favorites: [],

  addFavorite: (movie: Movie) =>
    set((state: FavoritesStore) => {
      const alreadyExists = state.favorites.some((item: Movie) => item.id === movie.id)

      if (alreadyExists) {
        return { favorites: state.favorites }
      }

      return {
        favorites: [...state.favorites, movie],
      }
    }),

  removeFavorite: (id: number) =>
    set((state: FavoritesStore) => ({
      favorites: state.favorites.filter((movie: Movie) => movie.id !== id),
    })),

  isFavorite: (id: number) => {
    return get().favorites.some((movie: Movie) => movie.id === id)
  },
}))