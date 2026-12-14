import React from "react";
import ReactDOM from "react-dom/client";
import InuPage from "./InuPage";
import "./index.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <InuPage />
  </React.StrictMode>
);

if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
