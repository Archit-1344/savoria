import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/global.css";

import { OrdersProvider } from "./context/OrdersContext";
import { MenuProvider } from "./context/MenuContext";
import { Toaster } from "react-hot-toast";
import { ReservationProvider } from "./context/ReservationContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
  <OrdersProvider>
  <MenuProvider>
    <ReservationProvider>

      <App />

     
      <Toaster
          position="top-right"
          reverseOrder={false}
        />

    </ReservationProvider>
  </MenuProvider>
</OrdersProvider>
</React.StrictMode>
);  