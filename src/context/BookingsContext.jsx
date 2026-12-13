import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const BookingsContext = createContext(null);

export function BookingsProvider({ children }) {
  const [bookings, setBookings] = useLocalStorage("uanzili_bookings", []);

  const addBooking = (booking) =>
    setBookings([{ id: Date.now(), statut: "En attente", ...booking }, ...bookings]);

  const cancelBooking = (id) =>
    setBookings(bookings.map((b) => (b.id === id ? { ...b, statut: "Annulée" } : b)));

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingsContext.Provider>
  );
}

export const useBookings = () => useContext(BookingsContext);
