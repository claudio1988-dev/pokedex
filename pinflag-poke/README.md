# Pokémon Pokédex

A React + TypeScript + Vite application that provides a complete Pokédex experience with search, filtering, and favorites functionality.

## Features

- **Landing Page**: Welcome screen with START button
- **Pokémon Grid**: Display Pokémon in a responsive 3-column grid (desktop: 3, tablet: 2, mobile: 1)
- **Pokémon Details**: Detailed view with description, stats, and artwork
- **Favorites System**: Add/remove Pokémon to favorites with localStorage persistence
- **Search & Filtering**: Search by name and show favorites only
- **Pagination**: 30 Pokémon per page
- **Responsive Design**: Mobile-first approach with breakpoints

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **State Management**: Zustand with localStorage persistence
- **HTTP Client**: Axios
- **Testing**: Vitest + React Testing Library
- **Styling**: CSS with responsive design

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pinflag-poke
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run tests in watch mode
- `npm run test:run` - Run tests once
- `npm run test:ui` - Run tests with UI (if available)

## Project Structure

```
src/
├── api/
│   └── pokeapi.ts          # PokeAPI client
├── components/
│   ├── Loader.tsx          # Loading component
│   ├── Pagination.tsx      # Pagination component
│   ├── PokeCard.tsx        # Individual Pokémon card
│   └── Toolbar.tsx         # Search and filter toolbar
├── routes/
│   ├── Landing.tsx         # Landing page
│   ├── PokeGrid.tsx        # Pokémon grid view
│   └── Pokedex.tsx         # Pokémon detail view
├── store/
│   └── favorites.ts        # Zustand store for favorites
├── test/
│   ├── PokeGrid.test.tsx   # Unit tests for PokeGrid
│   └── setup.ts            # Test configuration
├── types.ts                # TypeScript interfaces
├── App.tsx                 # Main app component
├── main.tsx                # App entry point
└── style.css               # Global styles
```

## API Integration

The app integrates with the [PokeAPI](https://pokeapi.co/) to fetch:
- Pokémon list with pagination
- Individual Pokémon data
- Pokémon species information (for descriptions)

## Testing

Tests are written using Vitest and React Testing Library. The main test suite covers:
- Loading states
- Pokémon list rendering
- Error handling
- Component integration

## Responsive Design

The application is fully responsive with breakpoints:
- **Desktop**: 3-column grid
- **Tablet**: 2-column grid  
- **Mobile**: 1-column grid

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License
