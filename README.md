# AccessiCall

A React Native contact management application built with Expo, featuring an accessible and intuitive interface for managing your contacts.

## Features

- **Contact Management**: Add, view, edit, and manage contacts
- **Clean UI**: Modern interface with themed components
- **Cross-Platform**: Runs on iOS, Android, and web
- **File-based Routing**: Built with Expo Router for seamless navigation
- **Persistent Storage**: Uses AsyncStorage for local data persistence

## Tech Stack

- **Framework**: Expo (SDK 54)
- **Language**: TypeScript
- **UI**: React Native with custom themed components
- **Navigation**: Expo Router with file-based routing
- **State Management**: React hooks
- **Storage**: AsyncStorage

## Getting Started

### Prerequisites

- Node.js installed
- Expo CLI (installed via npx)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

### Running the App

After starting the development server, you can open the app on:

- **iOS Simulator**: Press `i` in the terminal
- **Android Emulator**: Press `a` in the terminal
- **Expo Go**: Scan the QR code with the Expo Go app
- **Web Browser**: Press `w` in the terminal

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start on Android
- `npm run ios` - Start on iOS
- `npm run web` - Start on web
- `npm run lint` - Run ESLint

## Project Structure

```
AccessiCall/
├── app/                    # File-based routing screens
│   ├── (contacts)/        # Contact management screens
│   └── _layout.tsx        # Root layout
├── api/                   # API and data layer
├── components/            # Reusable components
├── constants/             # App constants
├── hooks/                 # Custom React hooks
└── assets/               # Images, fonts, and other assets
```

## Development

The app uses Expo's new architecture and React Compiler for improved performance. It features:

- Typed routes for type-safe navigation
- Edge-to-edge display on Android
- Dark mode support
- Haptic feedback integration

## License

Private
