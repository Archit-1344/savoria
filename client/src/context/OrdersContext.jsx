import { createContext, useState } from "react";

export const OrdersContext = createContext();

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useState([
    {
      id: "#101",
      customer: "Rahul Sharma",
      table: 4,
      item: "Paneer Tikka",
      amount: "₹450",
      status: "Preparing",
    },
    {
      id: "#102",
      customer: "Priya Verma",
      table: 2,
      item: "Veg Biryani",
      amount: "₹380",
      status: "Ready",
    },
    {
      id: "#103",
      customer: "Aman Singh",
      table: 7,
      item: "White Sauce Pasta",
      amount: "₹520",
      status: "Delivered",
    },
    {
      id: "#104",
      customer: "Neha Kapoor",
      table: 5,
      item: "Pizza",
      amount: "₹650",
      status: "Preparing",
    },
  ]);

  return (
    <OrdersContext.Provider value={{ orders, setOrders }}>
      {children}
    </OrdersContext.Provider>
  );
}