import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import PokeGrid from '../routes/PokeGrid';
import { pokeApi } from '../api/pokeapi';

vi.mock('../api/pokeapi');
const mockPokeApi = pokeApi as any;

vi.mock('../components/PokeCard', () => ({
  default: ({ pokemon }: { pokemon: any }) => (
    <div data-testid={`pokemon-${pokemon.id}`}>{pokemon.name}</div>
  )
}));

vi.mock('../components/Loader', () => ({
  default: () => <div data-testid="loader">Loading...</div>
}));

vi.mock('../components/Pagination', () => ({
  default: () => <div data-testid="pagination">Pagination</div>
}));

vi.mock('../components/Toolbar', () => ({
  default: () => <div data-testid="toolbar">Toolbar</div>
}));

vi.mock('../store/favorites', () => ({
  useFavoritesStore: () => ({
    favorites: []
  })
}));

const mockPokemonData = [
  {
    id: 1,
    name: 'bulbasaur',
    sprites: {
      front_default: 'bulbasaur.png',
      other: {
        'official-artwork': {
          front_default: 'bulbasaur-art.png'
        }
      }
    },
    types: [{ type: { name: 'grass' } }],
    height: 7,
    weight: 69
  },
  {
    id: 2,
    name: 'ivysaur',
    sprites: {
      front_default: 'ivysaur.png',
      other: {
        'official-artwork': {
          front_default: 'ivysaur-art.png'
        }
      }
    },
    types: [{ type: { name: 'grass' } }],
    height: 10,
    weight: 130
  }
];

const mockApiResponse = {
  count: 2,
  next: null,
  previous: null,
  results: [
    { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
    { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' }
  ]
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('PokeGrid', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('displays loader initially', () => {
    mockPokeApi.getPokemonList.mockResolvedValue(mockApiResponse);
    mockPokeApi.getPokemonByUrl.mockResolvedValue(mockPokemonData[0]);
    
    renderWithRouter(<PokeGrid />);
    
    expect(screen.getByTestId('loader')).toBeInTheDocument();
  });

  it('loads and displays Pokémon list', async () => {
    mockPokeApi.getPokemonList.mockResolvedValue(mockApiResponse);
    mockPokeApi.getPokemonByUrl
      .mockResolvedValueOnce(mockPokemonData[0])
      .mockResolvedValueOnce(mockPokemonData[1]);
    
    renderWithRouter(<PokeGrid />);
    
    await waitFor(() => {
      expect(screen.getByText('Pokédex')).toBeInTheDocument();
    });
    
    expect(screen.getByTestId('pokemon-1')).toBeInTheDocument();
    expect(screen.getByTestId('pokemon-2')).toBeInTheDocument();
  });

  it('handles API errors gracefully', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockPokeApi.getPokemonList.mockRejectedValue(new Error('API Error'));
    
    renderWithRouter(<PokeGrid />);
    
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith('Error fetching Pokémon data:', expect.any(Error));
    });
    
    consoleSpy.mockRestore();
  });

  it('displays toolbar and pagination components', async () => {
    mockPokeApi.getPokemonList.mockResolvedValue(mockApiResponse);
    mockPokeApi.getPokemonByUrl.mockResolvedValue(mockPokemonData[0]);
    
    renderWithRouter(<PokeGrid />);
    
    await waitFor(() => {
      expect(screen.getByTestId('toolbar')).toBeInTheDocument();
      expect(screen.getByTestId('pagination')).toBeInTheDocument();
    });
  });
});
