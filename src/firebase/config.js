// initializeApp conecta la app con TU proyecto de Firebase.
import { initializeApp } from "firebase/app";
// getFirestore nos da acceso a la base de datos Firestore de ese proyecto.
import { getFirestore } from "firebase/firestore";

// Datos de tu proyecto (Consola de Firebase > Configuración del proyecto > Tus apps).
const firebaseConfig = {
  apiKey: "AIzaSyDnHB5nyIB7M0UyjHgXzgSrQ-cYxtXKpKA",
  authDomain: "prestamo-equipos-cdad3.firebaseapp.com",
  projectId: "prestamo-equipos-cdad3",
  storageBucket: "prestamo-equipos-cdad3.firebasestorage.app",
  messagingSenderId: "541441260821",
  appId: "1:541441260821:web:d8d92f5870c84cca75bd1c"
};

// Se inicializa UNA sola vez aquí; los componentes no repiten esta configuración.
const app = initializeApp(firebaseConfig);

// Exportamos "db" con ese nombre exacto para que cualquier componente haga:
//   import { db } from "../firebase/config";
// y así pueda leer (getDocs) o escribir (addDoc) en Firestore.
export const db = getFirestore(app);