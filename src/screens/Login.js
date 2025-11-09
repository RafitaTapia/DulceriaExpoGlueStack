import React, {useState} from 'react';
import {View, Text, TextInput, Button, Alert, StyleSheet} from 'react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import authService from '../services/auth';
import { useTranslation } from 'react-i18next';

export default function Login({navigation}){
  const {t} = useTranslation();
  const [email,setEmail] = useState('');
  const [pass,setPass] = useState('');

  async function handleBiometric(){
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const enrolled = await LocalAuthentication.isEnrolledAsync();
    if (!hasHardware || !enrolled) return Alert.alert(t('login.no_biometry'));
    const result = await LocalAuthentication.authenticateAsync({ promptMessage: t('login.biometric_prompt') });
    if(result.success){
      await authService.loginWithToken();
      navigation.replace('Main');
    }
  }

  async function handleLogin(){
    try{
      await authService.loginEmail(email,pass);
      navigation.replace('Main');
    }catch(e){ Alert.alert(t('login.failed')) }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('login.title')}</Text>
      <TextInput placeholder={t('login.email')} value={email} onChangeText={setEmail} style={styles.input}/>
      <TextInput placeholder={t('login.pass')} secureTextEntry value={pass} onChangeText={setPass} style={styles.input}/>
      <Button title={t('login.login')} onPress={handleLogin} />
      <View style={{height:10}} />
      <Button title={t('login.use_biometric')} onPress={handleBiometric} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,justifyContent:'center',padding:20},
  title:{fontSize:20,marginBottom:12},
  input:{borderWidth:1,padding:10,marginVertical:8,borderRadius:6}
});
