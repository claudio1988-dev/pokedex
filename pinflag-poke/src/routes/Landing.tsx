import React from 'react';
import { Link } from 'react-router-dom';

const Landing: React.FC = () => {
  return (
    <div className="landing">
      <div className="landing-content">
        <h1>Welcome to the Pokémon World!</h1>
        <p>Explore the Pokédex and discover all Pokémon</p>
        
        <div className="landing-buttons">
          <Link to="/grid" className="btn btn-start">
            START
          </Link>
        </div>
        
        <div className="landing-features">
          <div className="feature">
            <h3>📱 Complete Pokédex</h3>
            <p>Access detailed information of all Pokémon</p>
          </div>
          <div className="feature">
            <h3>❤️ Favorites</h3>
            <p>Save your favorite Pokémon for quick access</p>
          </div>
          <div className="feature">
            <h3>🔍 Advanced Search</h3>
            <p>Filter and search Pokémon by name and more</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
