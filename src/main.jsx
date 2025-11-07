import React from "react";
import ReactDOM from "react-dom/client"
import App from "./App"
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import { BrowserRouter } from "react-router";

const Entrypoint =document.querySelector(".root");

const Root = ReactDOM.createRoot(Entrypoint);

Root.render(
  <React.StrictMode>
   <BrowserRouter>
         <App />
   </BrowserRouter>
  </React.StrictMode>
);