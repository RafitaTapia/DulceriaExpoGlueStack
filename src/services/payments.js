import Constants from 'expo-constants';
import axios from 'axios';

export async function createCheckoutSession(items){
  const API = Constants.manifest.extra.API_URL || 'https://tu-api.example.com';
  const res = await axios.post(API + '/create-checkout-session', { items }, { timeout: 8000 });
  return res.data;
}
