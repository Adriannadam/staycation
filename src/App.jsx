// src/App.jsx (VERSI FINAL YANG BENAR)

import { Routes, Route } from "react-router-dom";
import { BookingProvider } from "./contexts/BookingContext"; // 1. Impor Provider

// Impor semua halaman Anda
import LandingPage from "./pages/LandingPage";
import DetailPage from "./pages/DetailPage";
import BookingLayout from "./pages/BookingLayout";
import BookingInfo from "./pages/booking-steps/BookingInfo";
import Payment from "./pages/booking-steps/Payment";
import Confirmation from "./pages/booking-steps/Confirmation";

function App() {
  return (
    // 2. Bungkus seluruh aplikasi dengan BookingProvider
    <BookingProvider>
      <div className="font-sans">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/properties/:id" element={<DetailPage />} />

          {/* Semua rute di bawah ini sekarang akan berbagi state yang sama */}
          <Route path="/booking/:id" element={<BookingLayout />}>
            <Route path="info" element={<BookingInfo />} />
            <Route path="pay" element={<Payment />} />
            <Route path="confirm" element={<Confirmation />} />
          </Route>
        </Routes>
      </div>
    </BookingProvider>
  );
}

export default App;
