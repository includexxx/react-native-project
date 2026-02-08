# User Authentication App

A React Native (Expo) app with **Login**, **Signup**, and **Home** screens. Authentication state is managed with the **React Context API**, and **AsyncStorage** is used to persist the session so users stay logged in after closing the app.

## Features

### Core

- **AuthContext (Context API)**
  - `login(email, password)` – sign in
  - `signup(name, email, password)` – create account
  - `logout()` – sign out
  - `user` – current user (or `null`)
  - `isLoading` – initial load while restoring session

- **Screens**
  - **Login**: Email & password, validation errors (invalid format, wrong credentials), “Go to Signup”
  - **Signup**: Name, email, password, validation (required fields, valid email, password ≥ 6 chars), “Go to Login”
  - **Home**: Shows logged-in user’s name and email, “Logout” returns to Login

- **Navigation**  
  React Navigation (native stack) between Login, Signup, and Home. When `user` is set, only Home is shown; when not, Login/Signup stack is shown.

- **Persistence**  
  Logged-in user is stored in AsyncStorage and restored on app launch so the user remains logged in after restart.

### Bonus

- **Password visibility toggle**  
  Eye icon on password fields to show/hide the password (Ionicons: `eye-outline` / `eye-off-outline`).

### UI

- Themed colors and shared components (`AppTextInput`, `AppButton`, `PasswordInput`).
- Clear error messages and loading states on buttons.
- Keyboard-avoiding behavior and scrollable forms on small screens.

## Setup

### Prerequisites

- Node.js (LTS)
- npm or yarn
- Expo Go on your device (optional, for quick testing)

### Install and run

```bash
# Clone the repo (or use your project folder)
git clone <your-repo-url>
cd react-native-project

# Install dependencies (if not already done)
npm install

# Start Expo
npx expo start
```

Then:

- Press **i** for iOS simulator, **a** for Android emulator, or scan the QR code with **Expo Go** on a physical device.

### Scripts

| Command           | Description              |
|-------------------|--------------------------|
| `npm start`       | Start Expo dev server    |
| `npm run ios`     | Run on iOS               |
| `npm run android` | Run on Android           |
| `npm run web`     | Run in web browser       |

## Project structure

```
src/
├── components/       # Reusable UI (AppButton, AppTextInput, PasswordInput)
├── context/          # AuthContext (login, signup, logout, user)
├── navigation/       # Stack navigator and route types
├── screens/          # Login, Signup, Home, Loading
├── theme/            # colors
├── types/            # User, AuthContextType
└── utils/            # Email/password validation
App.tsx               # AuthProvider + NavigationContainer + AppNavigator
```

## Demo flow

1. **Signup**: Open app → Signup → enter name, email, password (≥ 6 chars) → Signup → lands on Home.
2. **Logout**: Home → Logout → back to Login.
3. **Login**: Login → same email/password → Home.
4. **Persistence**: Close app, reopen → still on Home (user restored from AsyncStorage).

## Tech stack

- **Expo** (SDK 54) with TypeScript
- **React Navigation** (native stack)
- **@react-native-async-storage/async-storage** for persistence
- **react-native-safe-area-context** for safe areas
- **@expo/vector-icons** (Ionicons) for the password visibility icon

## Screenshots / video

Add screenshots or a short screen recording here to show:

- Login and Signup forms with validation messages
- Home screen with user name/email and Logout
- Password visibility toggle and persisted login after app restart

---

Built with Expo CLI and React Native.
