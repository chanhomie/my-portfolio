import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import DetailPage from "./DetailPage";
import "./index.css";

const path = location.pathname.replace(/index\.html$/, "");
hydrateRoot(document.getElementById("root")!, <StrictMode><DetailPage path={path}/></StrictMode>);
