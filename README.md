# Coffee Delivery App

A mobile application built with **React Native** and **Expo**, designed to replicate a premium coffee shop ordering experience.

> **Live Demo:** This app is designed to run on iOS and Android via the Expo Go app.

---

## Tech Stack

- **Framework:** [React Native](https://reactnative.dev/) (v0.81)
- **Development Environment:** [Expo](https://expo.dev/) (SDK 54)
- **Routing:** [Expo Router](https://docs.expo.dev/router/introduction/) (File-based routing)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** React Native `StyleSheet`
- **Icons:** `@expo/vector-icons` (Ionicons)

---

## Installation & Setup

To run this project locally, follow these steps:

### 1. Clone the repository

Open your terminal and run:

```bash
git clone https://github.com/iibrahimx/coffee-delivery-app.git
cd coffee-delivery-app
```

### 2. Install dependencies

Run the following command to install all required packages:

```bash
npm install
```

### 3. Start the application

Ensure you have the Expo Go app installed on your physical device (Android or iOS). Then, run:

```bash
npx expo start -c
```

A QR code will appear in your terminal. Scan it with the Expo Go app to open the project on your phone.

---

## Project Structure

```text
coffee-delivery-app/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   ├── wishlist.tsx
│   │   ├── cart.tsx
│   │   └── notifications.tsx
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── details.tsx
│   ├── order.tsx
│   └── tracking.tsx
├── screenshots/
├── assets/
│   ├── fonts/
│   └── images/
├── components/
│   ├── HomeHeader.tsx
│   ├── PromoBanner.tsx
│   ├── CategoryTabs.tsx
│   └── CoffeeCard.tsx
├── data/
│   └── coffeeData.ts
└── README.md
```

---

## 📸 Screenshots

- **Home Screen:**

![Home Screen](/screenshots/home-screen.jpg)

- **Dashboard:**

![Dashboard](/screenshots/dashboard.jpg)

- **Details:**

![Details Page](/screenshots/detail.jpg)

- **Order:**

![Order Page](/screenshots/order.jpg)

- **Tracking:**

![Tracking](/screenshots/tracking.jpg)

---

## Future Improvements

If you wish to expand this app, consider the following:

- Replace coming soon tabs with actual UI
- Google Maps Integration
- Backend Integration

---

## Contribution

This project is open for learning and contributions! If you have suggestions or improvements, feel free to open an issue or submit a pull request.

---

> This project is for educational and portfolio purposes only.
