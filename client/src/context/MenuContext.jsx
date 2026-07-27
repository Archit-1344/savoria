import { createContext, useState } from "react";

export const MenuContext = createContext();

export function MenuProvider({ children }) {
  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      name: "Paneer Tikka",
      category: "Starter",
      price: 320,
      available: true,
    },
    {
      id: 2,
      name: "Veg Biryani",
      category: "Main Course",
      price: 280,
      available: true,
    },
    {
      id: 3,
      name: "White Sauce Pasta",
      category: "Italian",
      price: 350,
      available: false,
    },
    {
      id: 4,
      name: "Chocolate Brownie",
      category: "Dessert",
      price: 180,
      available: true,
    },
  ]);

  return (
    <MenuContext.Provider value={{ menuItems, setMenuItems }}>
      {children}
    </MenuContext.Provider>
  );
}