// src/pages/booking-steps/Confirmation.jsx (FILE BARU)

import React from "react";
import { useBooking } from "../../contexts/BookingContext";
import { useNavigate } from "react-router-dom";
import IllustrationSuccess from "../../assets/images/illustration-success.png";
import IconCheck from "../../assets/images/icon-check.png";

const Confirmation = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center text-center py-10">
      {/* Konten Utama */}
      <h1 className="text-3xl font-bold text-brand-dark-blue mb-4">
        Yay! Completed
      </h1>

      <div className="my-8">
        <img
          src={IllustrationSuccess}
          alt="Booking completed successfully"
          className="max-w-xs mx-auto"
        />
      </div>

      <p className="text-brand-gray mb-8">
        We will inform you via email later
        <br />
        once the transaction has been accepted
      </p>

      <button
        onClick={() => navigate("/")}
        className="w-full max-w-xs bg-brand-blue text-white font-semibold py-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
      >
        Back to Home
      </button>
    </div>
  );
};

export default Confirmation;
