import React from "react";
import ReactDOM from "react-dom/client";
import AiVideoPage from "./AiVideoPage";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <AiVideoPage />
  </React.StrictMode>
);

if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
