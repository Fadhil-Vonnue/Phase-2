import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
import "./index.css";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.tsx";

const root = document.getElementById("root");
if (!root) {
    throw new Error("Root element not found");
}
import AuthProvider from "./AuthProvider.tsx";
ReactDOM.createRoot(root).render(
    <StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </StrictMode>
);
