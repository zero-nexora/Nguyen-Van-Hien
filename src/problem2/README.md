# Token Swap Application

A simple and elegant token swap interface built with React, TypeScript, and Tailwind CSS.

## Features

- 🔄 Swap between different cryptocurrencies/tokens
- 💱 Real-time exchange rate calculation
- 🔍 Search and filter tokens
- 💰 USD value display for both currencies
- ⚡ Instant swap simulation
- 📱 Responsive design
- 🎨 Modern UI with shadcn/ui components

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **shadcn/ui** - UI components
- **Lucide React** - Icons

## Project Structure

```
src/
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── currency-button.tsx
│   └── token-selector.tsx
├── lib/
│   └── mock-data.ts     # Currency price data
├── App.tsx              # Main component
└── main.tsx
```

## Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Run development server:**

```bash
npm run dev
```

3. **Open browser:**

```
http://localhost:5173
```

## Build for Production

```bash
npm run build
```

Build output will be in the `dist/` folder.

## How to Use

1. **Enter Amount**: Type the amount you want to swap in the "You pay" field
2. **Select Tokens**: Click on token buttons to select from/to currencies
3. **Search**: Use the search bar in token selector to find specific tokens
4. **Swap Direction**: Click the swap arrow button to reverse the swap direction
5. **Execute Swap**: Click "Swap" button to simulate the transaction

## Features Explained

### Real-time Calculation

- Automatically calculates exchange rate based on token prices
- Updates USD equivalent values instantly
- Shows exchange rate (e.g., 1 ETH = X USDC)

### Token Selector

- Search through available tokens
- Displays token symbol and current price
- Highlights currently selected token
- Click to select and auto-closes

### Swap Simulation

- 2-second loading state
- Success/error message display
- Auto-resets after 3 seconds

### Input Validation

- Only accepts numbers and decimals
- Prevents negative values
- Shows error for invalid amounts

## Available Scripts

| Script            | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## Customization

### Adding New Tokens

Edit `src/lib/mock-data.ts`:

```typescript
export const CURRENCY_DATA = [
  { currency: "BTC", price: 43250.75 },
  { currency: "ETH", price: 2273.89 },
  // Add more tokens here
];
```

### Changing Default Tokens

In `src/App.tsx`:

```typescript
const [fromCurrency, setFromCurrency] = useState("ETH"); // Change default
const [toCurrency, setToCurrency] = useState("USDC"); // Change default
```

### Styling

The app uses Tailwind CSS. Modify classes in components or update `tailwind.config.js` for theme changes.

## Components

### Main Components

1. **App.tsx** - Main application logic and state management
2. **CurrencyButton** - Displays selected token with icon
3. **TokenSelector** - Modal dialog for token selection

### UI Components (shadcn/ui)

- Button
- Card
- Input
- Dialog
- Alert

## State Management

Uses React hooks:

- `useState` - Component state
- `useEffect` - Side effects for calculations
- `useMemo` - Memoized currency list

## License

MIT
