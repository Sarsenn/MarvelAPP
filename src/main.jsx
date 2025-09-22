import React from "react";
import App from "./components/app/App";
import MarvelService from "./services/MarvelService";
import "./style/style.scss";
import { createRoot } from "react-dom/client";

const marvelService = new MarvelService();

marvelService
  .getAllCharaters()
  .then((res) => res.data.results.forEach((item) => console.log(item.name)));

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
