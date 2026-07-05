import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAeGBZi438FQL0mEZ1QXfPO9Qhg52nSMSs',
  authDomain: 'voice-chat-84a6e.firebaseapp.com',
  projectId: 'voice-chat-84a6e',
  storageBucket: 'voice-chat-84a6e.appspot.com',
  messagingSenderId: '830930857825',
  appId: '1:830930857825:web:c6e2eeb79e2675720c1f20',
  measurementId: 'G-SXM8P1NJNG',
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
