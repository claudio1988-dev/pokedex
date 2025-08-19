import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Pokemon } from '../types';

interface FavoritesState {
  favorites: Pokemon[];
  addFavorite: (pokemon: Pokemon) => void;
  removeFavorite: (pokemonId: number) => void;
  isFavorite: (pokemonId: number) => boolean;
  toggleFavorite: (pokemon: Pokemon) => void;
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      
      addFavorite: (pokemon: Pokemon) => {
        set((state) => ({
          favorites: [...state.favorites, pokemon]
        }));
      },
      
      removeFavorite: (pokemonId: number) => {
        set((state) => ({
          favorites: state.favorites.filter(p => p.id !== pokemonId)
        }));
      },
      
      isFavorite: (pokemonId: number) => {
        return get().favorites.some(p => p.id === pokemonId);
      },
      
      toggleFavorite: (pokemon: Pokemon) => {
        const { isFavorite, addFavorite, removeFavorite } = get();
        if (isFavorite(pokemon.id)) {
          removeFavorite(pokemon.id);
        } else {
          addFavorite(pokemon);
        }
      }
    }),
    {
      name: 'pokemon-favorites',
    }
  )
);
