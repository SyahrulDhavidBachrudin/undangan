import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // Penting!
import App from "./App";
import "./index.css"; // Jika pakai TailwindCSS atau CSS lainnya

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter> {/* WAJIB: Router harus di sini */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);