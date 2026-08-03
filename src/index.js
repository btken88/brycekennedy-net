import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCfiezBYoh8fdMSaXadgnC3zXYi5sIH5xI",
  authDomain: "brycekennedy-net.firebaseapp.com",
  projectId: "brycekennedy-net",
  storageBucket: "brycekennedy-net.appspot.com",
  messagingSenderId: "635182932070",
  appId: "1:635182932070:web:92f349b8cfd837e1b60da7",
  measurementId: "G-DRW3N82STM",
};

const firebaseApp = initializeApp(firebaseConfig);
getAnalytics(firebaseApp);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();

