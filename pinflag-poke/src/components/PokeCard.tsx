import React from 'react';
import { Link } from 'react-router-dom';
import { useFavoritesStore } from '../store/favorites';
import type { Pokemon } from '../types';

interface PokeCardProps {
  pokemon: Pokemon;
}

const PokeCard: React.FC<PokeCardProps> = ({ pokemon }) => {
  const { isFavorite, toggleFavorite } = useFavoritesStore();
  const isPokemonFavorite = isFavorite(pokemon.id);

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

  const handleFavoriteButtonClick = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavorite(pokemon);
  };

  const getPokemonImage = () => {
    return pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default;
  };

  const getFallbackImage = () => {
    return pokemon.sprites.front_default;
  };

  const formatPokemonName = (name: string) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const formatPokemonId = (id: number) => {
    return `#${id.toString().padStart(3, '0')}`;
  };

  return (
    <Link to={`/pokedex/${pokemon.name}`} className="poke-card-link">
      <div className="poke-card">
        <div className="card-header">
          <span className="pokemon-id">{formatPokemonId(pokemon.id)}</span>
          <button
            className={`favorite-btn ${isPokemonFavorite ? 'favorited' : ''}`}
            onClick={handleFavoriteButtonClick}
            aria-label={isPokemonFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isPokemonFavorite ? '❤️' : '🤍'}
          </button>
        </div>
        
        <div className="pokemon-image">
          <img
            src={getPokemonImage()}
            alt={pokemon.name}
            onError={(event) => {
              const target = event.target as HTMLImageElement;
              target.src = getFallbackImage();
            }}
          />
        </div>
        
        <div className="pokemon-info">
          <h3 className="pokemon-name">{formatPokemonName(pokemon.name)}</h3>
          
          <div className="pokemon-types">
            {pokemon.types.map((type, index) => (
              <span
                key={index}
                className="type-badge"
                style={{ backgroundColor: getTypeColor(type.type.name) }}
              >
                {formatPokemonName(type.type.name)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PokeCard;
