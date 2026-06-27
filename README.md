# FrontendDevReactjs-ExelBoyAlfanso

Technical test submission for a Front End Developer role. This app implements a restaurant listing and detail view using React.

## Tech Stack

- React.js: `^19.2.0`
- Node.js: `v24.12.0`
- Package manager: `npm`
- Framework/routing: TanStack Start + TanStack Router
- State management: Redux Toolkit + React Redux
- Styling: Tailwind CSS
- Hosting target: Netlify

## Features

- Login page with demo credentials
- Auth state handled with Redux
- Restaurant listing page
- Client-side filters:
  - Open now
  - Price
- Cuisine/category search filter
- Restaurant cards showing:
  - Image from first `photos` item
  - First cuisine/category
  - Rating
  - Price range
  - Open/closed status
  - Restaurant name
  - Learn more navigation
- Restaurant detail page showing:
  - Restaurant name
  - Rating
  - Map
  - Reviews with image, name, rating, and text

## Data Source

Restaurant and review data are served from MockAPI.io.

The MockAPI.io data is shaped like an open restaurant API response so the UI can support listing, filtering, detail pages, photos, categories, ratings, price range, open status, map data, and reviews.

## Login Credentials

```txt
Username: user
Password: user123
```

## How to Start

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Build

```bash
npm run build
```

## Unit Testing

This project uses Vitest for unit testing.

```bash
npm run test
```
