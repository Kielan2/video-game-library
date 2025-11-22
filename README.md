# Epic Quest - Video Game Website

A modern video game website landing page with a game library powered by the RAWG API.

## Features

- **Landing Page**: Animated hero section, features, gameplay info, and community stats
- **Game Library**: Browse thousands of games with search, filters, and detailed information
- **GSAP Animations**: Smooth, professional animations throughout

## Setup Instructions

### 1. Get Your Free RAWG API Key

The game library requires a free API key from RAWG:

1. Visit [https://rawg.io/apidocs](https://rawg.io/apidocs)
2. Click "Get API Key" button
3. Sign up for a free account (or login if you already have one)
4. After login, you'll see your API key on the API Documentation page
5. Copy your API key

### 2. Add Your API Key

Open `library.js` and replace `YOUR_API_KEY_HERE` with your actual API key:

```javascript
// Line 2 in library.js
const API_KEY = 'your-actual-api-key-here';
```

### 3. Open the Website

Simply open `index.html` in your web browser to view the landing page, or open `library.html` to browse games.

## File Structure

```
├── index.html          # Main landing page
├── library.html        # Game library page
├── styles.css          # Shared styles
├── library.css         # Library-specific styles
├── script.js           # Landing page animations
├── library.js          # Library functionality & API calls
└── README.md           # This file
```

## Pages

### Landing Page (index.html)
- Hero section with animated title
- Game features showcase
- Gameplay information
- Community statistics
- Call-to-action section

### Library Page (library.html)
- Search games by name
- Filter by genre (Action, RPG, Strategy, etc.)
- Filter by platform (PC, PlayStation, Xbox, Switch)
- Sort by rating, release date, or popularity
- Click any game for detailed information
- Load more pagination

## Technologies Used

- **Vanilla JavaScript** - No frameworks
- **GSAP 3.12** - Animation library
- **RAWG API** - Game database
- **CSS Grid & Flexbox** - Modern layouts

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge)

## Credits

- Game data provided by [RAWG Video Games Database](https://rawg.io/)
- Animations powered by [GSAP](https://greensock.com/gsap/)

## License

Free to use for personal and educational projects.
