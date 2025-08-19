import axios from 'axios';
import type { Pokemon, PokemonListResponse, PokemonSpecies } from '../types';

const BASE_URL = 'https://pokeapi.co/api/v2';

export const pokeApi = {
  async getPokemonList(limit: number = 30, offset: number = 0): Promise<PokemonListResponse> {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    return response.data;
  },

  async getPokemon(nameOrId: string | number): Promise<Pokemon> {
    const response = await axios.get(`${BASE_URL}/pokemon/${nameOrId}`);
    return response.data;
  },

  async getPokemonByUrl(url: string): Promise<Pokemon> {
    const response = await axios.get(url);
    return response.data;
  },

  async getPokemonSpecies(id: number): Promise<PokemonSpecies> {
    const response = await axios.get(`${BASE_URL}/pokemon-species/${id}`);
    return response.data;
  }
};
