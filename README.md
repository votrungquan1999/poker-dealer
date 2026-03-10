# Poker Dealer Assistant

A mobile-first web app to assist poker dealers with action timers and pot management.

## Features

- **Action Timer** — Configurable countdown timer with sound alerts and adjustable duration
- **Pot Calculator** — Track player bets and calculate side pots automatically
- **Dark / Light Theme** — Toggle between themes; respects system preference
- **Responsive Navigation** — Bottom bar in portrait, side rail in landscape

## Tech Stack

| Category              | Tool                           |
| --------------------- | ------------------------------ |
| Framework             | Next.js 16 (App Router)        |
| Language              | TypeScript                     |
| UI Library            | React 19                       |
| Styling               | Tailwind CSS v4                |
| Linting / Formatting  | Biome v2                       |
| Testing               | Vitest + Testing Library       |
| Compiler              | React Compiler                 |

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app redirects to `/timer` by default.

## Scripts

| Command            | Description                |
| ------------------ | -------------------------- |
| `npm run dev`      | Start dev server           |
| `npm run build`    | Production build           |
| `npm start`        | Start production server    |
| `npm run lint`     | Run Biome linter           |
| `npm run format`   | Format code with Biome     |
| `npm test`         | Run tests (single run)     |
| `npm run test:watch` | Run tests in watch mode  |

## Project Structure

```
src/
├── app/
│   ├── (app)/
│   │   ├── timer/          # Timer page
│   │   └── pot/            # Pot calculator page
│   ├── layout.tsx          # Root layout (theme, fonts)
│   └── page.tsx            # Redirects to /timer
├── components/
│   ├── navigation/         # Bottom bar & side rail
│   ├── pot/                # Pot calculator components
│   ├── theme/              # ThemeProvider & ThemeToggle
│   └── timer/              # Timer components & contexts
├── hooks/                  # useTimer hook
└── lib/                    # Pot calculation logic, sound helpers
```

## License

[MIT](LICENSE)
