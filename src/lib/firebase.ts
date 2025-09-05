
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'leadflow-central-oe64d',
  appId: '1:50098201742:web:e0f3144f9d3e2ecd1315df',
  storageBucket: 'leadflow-central-oe64d.firebasestorage.app',
  apiKey: 'AIzaSyDsRqz-ao85N4dX_nEKCACcYBHjgOUED3U',
  authDomain: 'leadflow-central-oe64d.firebaseapp.com',
  messagingSenderId: '50098201742',
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
