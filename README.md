# Study Abroad Explorer

A React Native app (Expo + Expo Router) that lists study-abroad university programs and shows a details screen for each one.

## Tech stack

- Expo / Expo Router (file-based navigation)
- TypeScript
- NativeWind (Tailwind CSS for React Native)

## Project structure

```
app/
  _layout.tsx        # Stack navigator config
  index.tsx           # Home screen (list)
  details/[id].tsx    # Details screen (dynamic route)
components/
  ProgramCard.tsx      # Reusable list item
data/
  universities.ts      # Static program data
types/
  university.ts         # Shared TypeScript interface
```

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Start the dev server:
   ```
   npx expo start
   ```
3. Run on a device/simulator:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Or scan the QR code with the Expo Go app on your phone

## Features

- Home screen with a scrollable list of universities; automatically switches to a 2-column grid on wider/tablet screens (≥768px) via `useWindowDimensions`.
- Details screen with the program image, name, country, and full description.
- Fallback UI if a details route is opened with an invalid id.
- Fully typed data model with a shared `University` interface.

## Possible next steps

- Add a loading/skeleton state if data is later fetched from an API instead of a static file.
- Add unit tests for the card and details rendering.
- Add a search/filter input on the home screen.
