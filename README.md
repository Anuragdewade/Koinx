# KoinX – Tax Loss Harvesting Tool

A responsive React application that helps users optimise their crypto tax liability through strategic loss harvesting.

## Screenshots

> After running the app, the UI displays:
> - Pre-Harvesting capital gains card (dark background)
> - After-Harvesting card (blue background) that updates in real-time
> - Holdings table with selectable rows and "View All" toggle

## Setup Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm start

# 3. Build for production
npm run build
```

The app runs at `http://localhost:3000`.

## Features

- ✅ Pre & Post harvesting capital gains cards
- ✅ Real-time gain recalculation on row selection
- ✅ Select / deselect all holdings via header checkbox
- ✅ "You're going to save ₹X" savings indicator
- ✅ "View All" toggle for holdings table (shows top 5 initially)
- ✅ Profit/Loss color coding (green/red)
- ✅ Fully responsive (mobile + desktop)
- ✅ Loading states with spinner
- ✅ Error state handling
- ✅ Mock APIs using Promises (no external server needed)

## Tech Stack

- React 18
- CSS (custom, no UI library)
- Mock APIs via in-app Promises

## Assumptions

- Assets with zero LTCG balance/gain show "—" in the Long-Term column.
- Holdings are sorted by absolute Short-Term gain (descending) for relevance.
- "Amount to Sell" is populated with `totalHolding` of that asset when selected.
- Savings message only appears when post-harvesting realised gains < pre-harvesting realised gains.
- Currency is displayed in INR (₹).

## Folder Structure

```
src/
  components/
    GainsCard.jsx       # Capital gains display card (pre & after)
    HoldingsTable.jsx   # Holdings table with checkboxes
  data/
    mockApi.js          # Mock API functions returning Promises
  utils/
    calculations.js     # Tax calculation & formatting helpers
  App.jsx               # Root component, state management
  App.css               # All styles
  index.js              # Entry point
public/
  index.html
```
