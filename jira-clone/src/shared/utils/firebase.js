// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyClDTFSCNOZ8-QEZZana2zkj9LoAbXUlfg",
    authDomain: "jira-15162.firebaseapp.com",
    projectId: "jira-15162",
    storageBucket: "jira-15162.appspot.com",
    messagingSenderId: "1028637630424",
    appId: "1:1028637630424:web:298c660bb32c3cdfb61cad"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)