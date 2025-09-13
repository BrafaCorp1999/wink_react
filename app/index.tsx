import { useEffect } from 'react';
import { router } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('auth_session');
      if (saved) router.replace('/tabs/home');
      else router.replace('/auth/login');
    })();
  }, []);

  return null;
}

