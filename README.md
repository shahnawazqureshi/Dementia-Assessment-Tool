
# DAT - MoCA-Inspired Cognitive Assessment App

DAT (Digital Assessment Tool) is a mobile application designed to conduct visual memory-based cognitive assessments, inspired by the **Montreal Cognitive Assessment (MoCA)** model. It helps screen users for cognitive functioning using pattern recall and simple reasoning tasks.

## 🧠 Key Features

- 👤 **User Registration**: Name, age, and gender (anonymous login via Firebase)
- 🧩 **3-Round Assessment**:
  - Round 1: Visual memory + shape distractor
  - Round 2: Visual memory + numeric logic task
  - Round 3: Visual memory + sequence reasoning task
- 🎯 **Scoring System**:
  - MoCA-style scoring out of 30 (10 points per round)
  - Personalized feedback and interpretation
- 📊 **Result Summary**:
  - Score breakdown per round
  - Cognitive level interpretation (e.g., Excellent, Average)
  - Automatically stored in Firebase Firestore
- 🔥 **Built with**:
  - React Native (via Expo)
  - Firebase Authentication + Firestore

---

## 📱 Screens

- **RegisterScreen**: Collects user details
- **Round1Screen**, **Round2Screen**, **Round3Screen**: Conduct assessment tasks
- **ResultScreen**: Displays user score and MoCA-level interpretation

---

## 🛠 Tech Stack

- **React Native** with Expo
- **Firebase** (Authentication + Firestore)
- **React Navigation** for routing
- **Custom Hooks** for managing timers and assessment logic
- **Drag & Drop** UX for grid-based memory interaction

---

## 🔒 Security

- Firestore rules restrict access:
  - Each user can only read/write their own data
  - Anonymous authentication ensures privacy
- No personal health data is stored

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16.x
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase project configured (replace config in `src/services/firebase.js`)

### Installation

```bash
git clone https://github.com/zainkazmi786/DAT.git
cd moca-dat-app
npm install
npx expo start
````



---

## 📂 Folder Structure

```
src/
├── components/         # Reusable UI components (GridDisplay, TimerBar, etc.)
├── constants/          # Layout and color variables
├── hooks/              # Custom hooks (useTimer, useAssessment)
├── models/             # Data models (User, AssessmentResult)
├── navigation/         # React Navigation setup
├── screens/            # App screens
├── services/           # Firebase & utility services
├── utils/              # Helper utilities (scoring logic, shuffling, etc.)
App.js                  # Root component
```

---



## 🤝 Acknowledgements

* Inspired by [MoCA Test](https://www.mocatest.org/)
* Thanks to [React Native](https://reactnative.dev/), [Expo](https://expo.dev/), and [Firebase](https://firebase.google.com/)

```


