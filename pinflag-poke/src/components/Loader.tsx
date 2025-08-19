import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="loader-container">
      <div className="loader">
        <div className="pokeball">
          <div className="pokeball-top"></div>
          <div className="pokeball-center"></div>
          <div className="pokeball-bottom"></div>
        </div>
        <p>Loading Pokémon...</p>
      </div>
    </div>
  );
};

export default Loader;
