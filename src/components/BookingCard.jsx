// src/components/BookingCard.jsx (VERSI FINAL)

import React, { useState, useEffect, useRef } from "react";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { useNavigate } from "react-router-dom";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import { useBooking } from "../contexts/BookingContext"; // Pastikan path ini benar

const formatCurrency = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  })
    .format(number)
    .replace("Rp", "Rp. ");
};

const BookingCard = ({ item }) => {
  if (!item) {
    return (
      <div className="sticky top-24 p-8 border rounded-2xl shadow-lg">
        Loading...
      </div>
    );
  }

  const navigate = useNavigate();
  const { _id, price } = item;

  // === PERBAIKAN KRUSIAL DI SINI ===
  const { setBookingData } = useBooking(); // Panggil hook dengan ()

  const [openDate, setOpenDate] = useState(false);
  const [date, setDate] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);
  const [numberOfNights, setNumberOfNights] = useState(0);

  // EFEK UNTUK MENGHITUNG MALAM DAN MENYIMPAN KE CONTEXT
  useEffect(() => {
    const { startDate, endDate } = date[0];
    let nights = 0;
    if (startDate && endDate && startDate !== endDate) {
      const timeDiff = endDate.getTime() - startDate.getTime();
      nights = Math.ceil(timeDiff / (1000 * 3600 * 24));
    }
    setNumberOfNights(nights);

    // Simpan data booking ke context setiap kali tanggal berubah
    setBookingData((prevData) => ({
      ...prevData,
      duration: nights,
      bookingStartDate: startDate,
      bookingEndDate: endDate,
    }));
  }, [date, setBookingData]); // Tambahkan setBookingData ke dependency array

  // Handler untuk tombol "Continue to Book"
  const handleBooking = () => {
    // Cukup navigasi, karena data sudah ada di context
    navigate(`/booking/${_id}/info`);
  };

  // Ref untuk klik di luar kalender (kode ini sudah benar)
  const dateRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dateRef.current && !dateRef.current.contains(event.target)) {
        setOpenDate(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalPrice = price * numberOfNights;

  return (
    <div className="sticky top-24 p-8 border rounded-2xl shadow-lg">
      <h3 className="font-semibold text-lg text-brand-dark-blue mb-4">
        Start Booking
      </h3>
      <h2 className="text-3xl font-bold text-brand-teal">
        {formatCurrency(price)}
        <span className="text-brand-gray font-light text-xl">/night</span>
      </h2>

      <div className="mt-6">
        <label className="text-brand-dark-blue font-medium">
          How long you will stay?
        </label>
        <div
          onClick={() => setOpenDate(!openDate)}
          className={`cursor-pointer w-full bg-gray-100 rounded-md py-3 px-4 mt-2 border border-gray-300 text-sm ${
            !date[0].startDate ? "text-gray-400" : "text-brand-dark-blue"
          }`}
        >
          {date[0].startDate && date[0].endDate
            ? `${format(date[0].startDate, "dd/MM/yyyy")} to ${format(
                date[0].endDate,
                "dd/MM/yyyy"
              )}`
            : "Select your dates"}
        </div>

        {openDate && (
          <div
            ref={dateRef}
            className="absolute z-20 shadow-xl bg-white rounded-lg mt-2"
          >
            <DateRange
              editableDateInputs={true}
              onChange={(item) => setDate([item.selection])}
              moveRangeOnFirstSelection={false}
              ranges={date}
              minDate={new Date()}
              rangeColors={["#1ABC9C"]}
              showDateDisplay={false}
            />
          </div>
        )}
      </div>

      {numberOfNights > 0 && (
        <p className="text-brand-gray text-sm mt-6">
          You will pay{" "}
          <span className="font-semibold text-brand-dark-blue">
            {formatCurrency(totalPrice)}
          </span>{" "}
          per{" "}
          <span className="font-semibold text-brand-dark-blue">
            {numberOfNights} night{numberOfNights > 1 && "s"}
          </span>
        </p>
      )}

      <button
        type="button"
        onClick={handleBooking}
        disabled={numberOfNights === 0}
        className="mt-6 w-full bg-brand-blue text-white font-semibold py-3 rounded-md shadow-lg transition-all duration-300 disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700"
      >
        Continue to Book
      </button>
    </div>
  );
};

export default BookingCard;
