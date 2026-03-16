# Expense Tracker App

A mobile expense tracker built with React Native (Expo) and TypeScript. It helps users track daily expenses, categorize spending, and view dashboards and analytics. The backend API is expected to be provided by a Laravel service.

## Features

- Authentication (register, login, logout)
- Expense management (add, edit, delete, view list, view detail)
- Categories for expenses
- Dashboard with monthly summary and breakdowns
- Charts and analytics (planned)
- Offline capability (optional, planned)

## Tech Stack

- React Native (Expo)
- TypeScript
- Zustand (state)
- React Navigation
- React Hook Form + Zod (forms + validation)
- Axios (API)
- NativeWind (Tailwind CSS)

## Architecture Overview

This repo follows a feature-based modular architecture with a predictable data flow:

Screen -> Hook -> Service -> API

Key folders:

- `src/app`: App-level providers and navigation
- `src/features`: Feature modules (auth, expenses, dashboard)
- `src/components/ui`: Reusable UI components
- `src/services`: Shared services (Axios instance)
- `src/utils`: Pure utilities
- `src/constants`: App constants

## Getting Started

### Requirements

- Node.js (LTS recommended)
- Expo CLI

### Install

```bash
npm install
```

### Run

```bash
npm run start
```

Other platforms:

```bash
npm run android
npm run ios
npm run web
```

## Environment Configuration

The API base URL can be set using the Expo public environment variable:

- `EXPO_PUBLIC_API_URL`

If not provided, the default base URL is:

- `https://expes-tracker.test`

## Project Structure

```text
src/
  app/
    navigation/
    providers/
  components/
    ui/
  constants/
  features/
    auth/
      components/
      hooks/
      screens/
      services/
      store/
      types.ts
    expenses/
      screens/
    dashboard/
      screens/
  services/
  utils/
```

## Scripts

- `npm run start` - Start the Expo dev server
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run web` - Run on web

## Notes

- Styling uses NativeWind (Tailwind classes)
- Business logic should live in hooks/services, not screens
- Zustand stores live inside each feature's `store` directory

## License

Private (no license specified)
