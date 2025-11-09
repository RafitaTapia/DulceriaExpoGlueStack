import AsyncStorage from '@react-native-async-storage/async-storage';

const seed = [
  { id: 'p1', name: 'Leche Semidescremada', category: 'Lácteos', price: 18 },
  { id: 'p2', name: 'Pan Integral', category: 'Panadería', price: 14 },
  { id: 'p3', name: 'Chocolates Surtidos', category: 'Snacks', price: 45 },
];

async function list(opts = {}) {
  try {
    const raw = await AsyncStorage.getItem('products_cache');
    if (raw) return JSON.parse(raw);
  } catch(e){}
  await AsyncStorage.setItem('products_cache', JSON.stringify(seed));
  return seed;
}

async function addToCart(item){
  const cartRaw = await AsyncStorage.getItem('cart') || '[]';
  const cart = JSON.parse(cartRaw);
  cart.push(item);
  await AsyncStorage.setItem('cart', JSON.stringify(cart));
  return cart;
}

async function getCart(){
  const cartRaw = await AsyncStorage.getItem('cart') || '[]';
  return JSON.parse(cartRaw);
}

async function removeFromCart(id){
  const cart = JSON.parse(await AsyncStorage.getItem('cart') || '[]');
  const newCart = cart.filter(i => i.id !== id);
  await AsyncStorage.setItem('cart', JSON.stringify(newCart));
  return newCart;
}

export default { list, addToCart, getCart, removeFromCart };
