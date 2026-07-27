import { createContext, useState } from "react";

export const ReservationContext = createContext();

export function ReservationProvider({ children }) {
  const [reservations, setReservations] = useState([
    {
      id: 1,
      customer: "Rahul Sharma",
      phone: "9876543210",
      table: 5,
      guests: 4,
      date: "2026-07-27",
      time: "20:00",
      status: "Booked",
    },
    {
      id: 2,
      customer: "Priya Singh",
      phone: "9123456780",
      table: 2,
      guests: 2,
      date: "2026-07-27",
      time: "19:30",
      status: "Seated",
    },
  ]);

  return (
    <ReservationContext.Provider
      value={{
        reservations,
        setReservations,
      }}
    >
      {children}
    </ReservationContext.Provider>
  );
}