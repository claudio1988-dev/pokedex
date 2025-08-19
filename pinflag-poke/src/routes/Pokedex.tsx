import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { pokeApi } from '../api/pokeapi';
import type { Pokemon, PokemonSpecies } from '../types';
import { useFavoritesStore } from '../store/favorites';
import Loader from '../components/Loader';

const Pokedex: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const [pokemonData, setPokemonData] = useState<Pokemon | null>(null);
  const [speciesData, setSpeciesData] = useState<PokemonSpecies | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavoritesStore();

  useEffect(() => {
    if (name) {
      fetchPokemonDetails();
    }
  }, [name]);

  const fetchPokemonDetails = async () => {
    try {
      setIsLoading(true);
      const pokemonResponse = await pokeApi.getPokemon(name!);
      setPokemonData(pokemonResponse);
      
      const speciesResponse = await pokeApi.getPokemonSpecies(pokemonResponse.id);
      setSpeciesData(speciesResponse);
    } catch (error) {
      console.error('Error fetching Pokémon details:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getPokemonDescription = () => {
    if (!speciesData) return '';
    
    const englishDescription = speciesData.flavor_text_entries.find(
      entry => entry.language.name === 'en'
    );
    
    return englishDescription ? englishDescription.flavor_text : 'No description available';
  };

  const getTypeColor = (typeName: string) => {
    const typeColorMap: { [key: string]: string } = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC'
    };
    return typeColorMap[typeName] || '#A8A878';
  };

  const getPokemonImage = () => {
    return pokemonData?.sprites.other['official-artwork'].front_default || pokemonData?.sprites.front_default;
  };

  const getFallbackImage = () => {
    return pokemonData?.sprites.front_default || '';
  };

  const formatPokemonName = (name: string) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const formatPokemonId = (id: number) => {
    return `#${id.toString().padStart(3, '0')}`;
  };

  const formatHeight = (height: number) => {
    return `${(height / 10).toFixed(1)}m`;
  };

  const formatWeight = (weight: number) => {
    return `${(weight / 10).toFixed(1)}kg`;
  };

  if (isLoading) {
    return <Loader />;
  }

  if (!pokemonData) {
    return (
      <div className="error">
        <h2>Pokémon not found</h2>
        <Link to="/grid" className="btn">Back to Grid</Link>
      </div>
    );
  }

  const isPokemonFavorite = isFavorite(pokemonData.id);

  return (
    <div className="pokedex-detail">
      <div className="header">
        <h1>Pokémon Details</h1>
        <Link to="/grid" className="back-link">← Back to Grid</Link>
      </div>
      
      <div className="pokemon-detail">
        <div className="pokemon-image">
          <img
            src={getPokemonImage()}
            alt={pokemonData.name}
            onError={(event) => {
              const target = event.target as HTMLImageElement;
              target.src = getFallbackImage();
            }}
          />
        </div>
        
        <div className="pokemon-info">
          <div className="pokemon-header">
            <h2 className="pokemon-name">
              {formatPokemonName(pokemonData.name)}
            </h2>
            <span className="pokemon-id">{formatPokemonId(pokemonData.id)}</span>
            <button
              className={`favorite-btn ${isPokemonFavorite ? 'favorited' : ''}`}
              onClick={() => toggleFavorite(pokemonData)}
              aria-label={isPokemonFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isPokemonFavorite ? '❤️' : '🤍'}
            </button>
          </div>
          
          <div className="pokemon-types">
            {pokemonData.types.map((type, index) => (
              <span
                key={index}
                className="type-badge"
                style={{ backgroundColor: getTypeColor(type.type.name) }}
              >
                {formatPokemonName(type.type.name)}
              </span>
            ))}
          </div>
          
          <div className="pokemon-stats">
            <div className="stat">
              <span className="stat-label">Height (HT):</span>
              <span className="stat-value">{formatHeight(pokemonData.height)}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Weight (WT):</span>
              <span className="stat-value">{formatWeight(pokemonData.weight)}</span>
            </div>
          </div>
          
          <div className="pokemon-description">
            <h3>Description</h3>
            <p>{getPokemonDescription()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pokedex;
