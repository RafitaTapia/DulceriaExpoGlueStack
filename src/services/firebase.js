import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import Constants from 'expo-constants';

const firebaseConfig = {
  apiKey: Constants.manifest.extra.FIREBASE_API_KEY,
  authDomain: Constants.manifest.extra.FIREBASE_AUTH_DOMAIN,
  projectId: Constants.manifest.extra.FIREBASE_PROJECT_ID,
  storageBucket: Constants.manifest.extra.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: Constants.manifest.extra.FIREBASE_MESSAGING_SENDER_ID,
  appId: Constants.manifest.extra.FIREBASE_APP_ID,
};

let db;
try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
} catch (e) {
  console.log('Firebase init error (possibly missing env)', e);
}

export async function createProduct(data){
  const col = collection(db,'products');
  const r = await addDoc(col,data);
  return r.id;
}

export async function listProducts(){
  const col = collection(db,'products');
  const snap = await getDocs(col);
  return snap.docs.map(d=>({id:d.id,...d.data()}));
}

export async function updateProduct(id,changes){
  const ref = doc(db,'products',id);
  await updateDoc(ref,changes);
}

export async function deleteProduct(id){
  const ref = doc(db,'products',id);
  await deleteDoc(ref);
}

export { db };
