import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './routes/Landing';
import PokeGrid from './routes/PokeGrid';
import Pokedex from './routes/Pokedex';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/grid" element={<PokeGrid />} />
          <Route path="/pokedex/:name" element={<Pokedex />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
