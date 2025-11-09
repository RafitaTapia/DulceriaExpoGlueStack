import * as SecureStore from 'expo-secure-store';

async function loginEmail(email, pass){
  if(!email || !pass) throw new Error('Credenciales incompletas');
  const token = 'mock-token-' + Date.now();
  await SecureStore.setItemAsync('user_token', token);
  await SecureStore.setItemAsync('user_email', email);
  return { token };
}

async function loginWithToken(){
  const t = await SecureStore.getItemAsync('user_token');
  if(!t) throw new Error('No token');
  return { token: t };
}

async function signOut(){
  await SecureStore.deleteItemAsync('user_token');
  await SecureStore.deleteItemAsync('user_email');
}

export default { loginEmail, loginWithToken, signOut };
