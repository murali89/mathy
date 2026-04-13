# Mathy - Math Tutor for Kids

Mathy is an interactive math learning app built with React and Vite, designed to help young children practice counting and place value concepts through colorful, game-like exercises.

## Levels

### Counting
- Displays a random set of colorful dots (1-9)
- Children drag dots into a **tens frame** to count them
- Pick the correct number from multiple-choice answers
- 8 problems per round

### Place Value (Splodge)
- Introduces **splodges** — blob shapes each containing 10 dots — to teach tens and ones
- Problems range from pure multiples of 10 (splodges only) to mixed tens + loose dots
- Pick the correct total from multiple-choice answers
- 8 problems per round

Each correct answer triggers a celebration animation. Completing all 8 problems shows a "All done!" screen with stars.

## Tech Stack

- **React 18** (with hooks)
- **Vite 6** (dev server + build)
- **Google Fonts** (Nunito)
- No additional UI libraries — custom CSS with mobile-first design

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/murali89/mathy.git
cd mathy

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` by default.

## Available Scripts

| Command             | Description                                      |
|---------------------|--------------------------------------------------|
| `npm run dev`       | Start the Vite development server with hot reload |
| `npm run build`     | Build optimized production bundle to `dist/`      |
| `npm run preview`   | Preview the production build locally              |

## Project Structure

```
src/
  App.jsx                   # Root component with screen routing
  App.css                   # Global styles
  main.jsx                  # Entry point
  components/
    LevelSelect.jsx         # Home screen with level cards
    Dot.jsx                 # Draggable dot component
    TensFrame.jsx           # 10-cell frame for counting
    Splodge.jsx             # SVG blob containing 10 dots
    NumberChoices.jsx        # Multiple-choice answer buttons
    Celebration.jsx         # Correct-answer animation
  levels/
    CountingLevel.jsx       # Counting game logic
    SplodgeLevel.jsx        # Place value game logic
  data/
    problems.js             # Problem generation & distractor logic
```
