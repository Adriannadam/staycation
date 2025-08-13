// src/contexts/BookingContext.js

import React, { createContext, useState, useContext } from "react";

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
  const [bookingData, setBookingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    duration: 0, // <-- Pastikan ini ada
    bookingStartDate: null,
    bookingEndDate: null,
    // properti lain
  });

  const value = { bookingData, setBookingData };

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
};
