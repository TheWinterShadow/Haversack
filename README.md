# Haversack - D&D Character Management Website

A modern, user-friendly D&D character management web application built with React that supports both D&D 5e and 2024 rulesets. Features include character sheet management, automated dice rolling, spell tracking, and campaign event notes.

## Features

- **Edition Support**: Supports both D&D 5e and 2024 rulesets
- **12 Color Themes**: Choose from 12 distinct visual themes
- **8 Layout Designs**: Select from 8 different structural layouts (96 combinations total!)
- **Auto-calculations**: Automatically calculates ability modifiers, proficiency bonuses, skill bonuses, AC, spell save DC
- **Dice Rolling**: Built-in dice rolling with support for Roll20 integration
- **Spell Management**: Track spell slots, cantrips, and spells
- **Equipment Tracking**: Manage weapons, armor, inventory, and currency
- **Campaign Events**: Track campaign events and session notes
- **Local Storage**: Data stored locally in browser with JSON export/import
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **CSS** for styling (no framework dependencies)
- **LocalStorage** for data persistence (easily swappable to server backend)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/TheWinterShadow/Haversack.git
cd Haversack
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Architecture

The application follows a **layered, modular architecture**:

1. **UI Layer**: React components (presentation only)
2. **Business Logic Layer**: Services and calculation engines
3. **Storage Abstraction Layer**: Interface-based repository pattern
4. **Integration Layer**: External API adapters (Roll20, etc.)

### Key Design Principles

- **Configurable Formulas**: All D&D calculations stored in editable JSON files
- **Storage Flexibility**: Easy to swap localStorage → server backend
- **Roll20 Integration**: Pluggable dice rolling service
- **Theme/Layout Flexibility**: Independent systems for maximum customization
- **Clean Code**: Comprehensive documentation, SOLID principles, type safety

## Project Structure

```
src/
├── core/              # Core business logic
│   ├── character/     # Character model and validation
│   ├── formulas/      # Formula engine and ruleset configs
│   └── rulesets/      # Ruleset configuration (5e vs 2024)
├── services/          # Business services
│   ├── storage/       # Storage implementations
│   ├── dice/          # Dice rolling services
│   └── calculator/    # Character calculations
├── themes/            # Theme system (12 themes)
├── layouts/           # Layout system (8 layouts)
├── components/        # React components
├── hooks/             # Custom React hooks
├── types/             # TypeScript type definitions
└── config/            # App configuration
```

## Customization

### Themes

Choose from 12 color themes:
- Parchment & Ink
- Midnight Dungeon
- Forest Grove
- Arcane Library
- Minimalist Modern (default)
- Steampunk Workshop
- Cyberpunk Neon
- Eldritch Horror
- Sunset Tavern
- Ocean Depths
- High Fantasy Ornate
- Crimson Battlefield

### Layouts

Choose from 8 layout designs:
- Tabbed Navigation (default)
- Sidebar Navigation
- Card Grid
- Single Page Scroll
- Split View
- Accordion
- Dashboard
- Floating Panels

Access theme and layout selectors via the settings button (⚙️) in the header.

## Configuration

Edit `src/config/app.config.ts` to configure:
- Storage backend (localStorage, indexeddb, server)
- Dice backend (local, roll20)
- API keys and URLs

## Formula System

All D&D calculations are driven by JSON configuration files in `src/core/formulas/rulesets/`. To update formulas, simply edit the JSON files and reload the app - no code compilation needed!

## Storage

The application uses a repository pattern for data persistence. By default, data is stored in browser localStorage. To switch to a server backend:

1. Implement `ServerRepository` class
2. Update `app.config.ts` to use `server` backend
3. No other code changes needed!

## Roll20 Integration

The application includes optional Roll20 API integration for dice rolling. When Roll20 API is detected, dice rolls automatically appear in the Roll20 campaign chat.

## Development

### Code Quality

- **ESLint**: Code quality rules
- **Prettier**: Consistent formatting
- **TypeScript Strict Mode**: Type safety
- **JSDoc**: Comprehensive documentation

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## License

MIT License - see LICENSE file for details

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
