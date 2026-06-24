
import { initializeApp } from "firebase/app"; //crea la conexion de la app con firebase
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyA7fRUfgv9g7XVS3fa11pd3a483A2CHp6I",
  authDomain: "e-commerce-5c7ea.firebaseapp.com",
  projectId: "e-commerce-5c7ea",
  storageBucket: "e-commerce-5c7ea.firebasestorage.app",
  messagingSenderId: "1012837140543",
  appId: "1:1012837140543:web:1d2d306ea3e88d1674108a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

//OBTENER FIRESTORE 
export const db =  getFirestore(app)