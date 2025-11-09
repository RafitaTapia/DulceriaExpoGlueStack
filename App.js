import 'react-native-gesture-handler';
import React, {useEffect, useState} from 'react';
import {I18nextProvider} from 'react-i18next';
import {NavigationContainer} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import Navigation from './src/navigation';
import i18n from './src/i18n';
import {StatusBar} from 'react-native';
import * as SecureStore from 'expo-secure-store';

export default function App() {
  const [theme, setTheme] = useState('light');

  useEffect(()=>{
    (async()=>{
      try{
        const t = await SecureStore.getItemAsync('app_theme');
        if (t) setTheme(t);
      }catch(e){console.log('SecureStore read err', e)}
    })();
  },[]);

  return (
    <I18nextProvider i18n={i18n}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar barStyle={theme==='light'?'dark-content':'light-content'} />
          <Navigation />
        </NavigationContainer>
      </SafeAreaProvider>
    </I18nextProvider>
  );
}
