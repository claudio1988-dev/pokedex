import React, { useState, useEffect } from 'react';
import type { SearchFilters } from '../types';

interface ToolbarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: Partial<SearchFilters>) => void;
}

const Toolbar: React.FC<ToolbarProps> = ({ filters, onFiltersChange }) => {
  const [searchInput, setSearchInput] = useState(filters.searchTerm);

  useEffect(() => {
    const searchTimer = setTimeout(() => {
      if (searchInput !== filters.searchTerm) {
        onFiltersChange({ searchTerm: searchInput });
      }
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [searchInput, filters.searchTerm, onFiltersChange]);

  const handleSearchInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(event.target.value);
  };

  const handleFavoritesToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ showFavoritesOnly: event.target.checked });
  };

  const handleClearAllFilters = () => {
    setSearchInput('');
    onFiltersChange({
      searchTerm: '',
      showFavoritesOnly: false
    });
  };

  return (
    <div className="toolbar">
      <div className="toolbar-section">
        <label htmlFor="search">Search by name:</label>
        <input
          id="search"
          type="text"
          placeholder="Pokémon name..."
          value={searchInput}
          onChange={handleSearchInputChange}
          className="search-input"
        />
      </div>

      <div className="toolbar-section">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={filters.showFavoritesOnly}
            onChange={handleFavoritesToggle}
            className="favorites-checkbox"
          />
          Show favorites only
        </label>
      </div>

      <div className="toolbar-section">
        <button
          className="clear-filters-btn"
          onClick={handleClearAllFilters}
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
