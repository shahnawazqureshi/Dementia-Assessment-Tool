// App.js
import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { auth } from './src/services/firebase';
import { signInAnonymously } from 'firebase/auth';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (!auth.currentUser) {
          await signInAnonymously(auth);
        }
        setAuthReady(true);
      } catch (err) {
        console.error('Auth init error:', err);
      }
    };
    initAuth();
  }, []);

  if (!authReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
        <Text>Initializing Auth...</Text>
      </View>
    );
  }

  return <AppNavigator />;
}