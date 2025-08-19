import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import PokeCard from '../components/PokeCard';
import Loader from '../components/Loader';
import Pagination from '../components/Pagination';
import Toolbar from '../components/Toolbar';
import { pokeApi } from '../api/pokeapi';
import type { Pokemon, PokemonListResponse, SearchFilters } from '../types';
import { useFavoritesStore } from '../store/favorites';

const PokeGrid: React.FC = () => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    searchTerm: '',
    showFavoritesOnly: false
  });

  const { favorites } = useFavoritesStore();
  const pokemonPerPage = 30;

  useEffect(() => {
    fetchPokemonData();
  }, [currentPage]);

  useEffect(() => {
    applySearchFilters();
  }, [searchFilters, allPokemon, favorites]);

  const fetchPokemonData = async () => {
    try {
      setIsLoading(true);
      const offset = (currentPage - 1) * pokemonPerPage;
      const response: PokemonListResponse = await pokeApi.getPokemonList(pokemonPerPage, offset);
      
      const pokemonData = await Promise.all(
        response.results.map(pokemon => pokeApi.getPokemonByUrl(pokemon.url))
      );
      
      setAllPokemon(pokemonData);
      setTotalPages(Math.ceil(response.count / pokemonPerPage));
    } catch (error) {
      console.error('Error fetching Pokémon data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const applySearchFilters = useCallback(() => {
    let filteredResults = [...allPokemon];

    if (searchFilters.searchTerm) {
      filteredResults = filteredResults.filter(pokemon =>
        pokemon.name.toLowerCase().includes(searchFilters.searchTerm.toLowerCase())
      );
    }

    if (searchFilters.showFavoritesOnly) {
      filteredResults = filteredResults.filter(pokemon =>
        favorites.some(favorite => favorite.id === pokemon.id)
      );
    }

    setPokemonList(filteredResults);
  }, [searchFilters, allPokemon, favorites]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleFilterChange = (newFilters: Partial<SearchFilters>) => {
    setSearchFilters(prev => ({ ...prev, ...newFilters }));
    if (currentPage !== 1) {
      setCurrentPage(1);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="poke-grid">
      <div className="header">
        <h1>Pokédex</h1>
        <Link to="/" className="back-link">← Back to Landing</Link>
      </div>
      
      <Toolbar filters={searchFilters} onFiltersChange={handleFilterChange} />
      
      <div className="pokemon-grid">
        {pokemonList.map(pokemon => (
          <PokeCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
      
      {pokemonList.length === 0 && (
        <div className="no-results">
          <p>No Pokémon found matching your criteria.</p>
        </div>
      )}
      
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default PokeGrid;
