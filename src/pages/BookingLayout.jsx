// src/pages/BookingLayout.jsx (VERSI FINAL YANG SUDAH SAYA UBAH)

import React, { useState, useEffect } from "react";
import {
  Outlet,
  useParams,
  useLocation,
  Link,
  useNavigate,
} from "react-router-dom";
import { mockLandingData } from "../data/mockData";

// Komponen ItemPreviewCard (tidak ada perubahan)
const ItemPreviewCard = ({ item }) => (
  <div className="w-full">
    <img
      src={item.imageUrl}
      alt={item.name}
      className="w-full h-48 object-cover rounded-lg mb-4"
    />
    <div className="flex justify-between items-center">
      <div>
        <h3 className="font-semibold text-brand-dark-blue">{item.name}</h3>
        <p className="text-sm text-brand-gray">{item.location}</p>
      </div>
      <p className="font-semibold text-brand-dark-blue">
        Rp. {item.price.toLocaleString("id-ID")}
        <span className="font-light text-brand-gray">/night</span>
      </p>
    </div>
  </div>
);

// Komponen Stepper (tidak ada perubahan)
const Stepper = ({ currentStep }) => {
  const steps = [1, 2, 3];
  return (
    <div className="flex items-center space-x-2">
      {steps.map((step, index) => (
        <React.Fragment key={step}>
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
              currentStep >= step
                ? "bg-brand-blue text-white"
                : "bg-gray-200 text-gray-400"
            } transition-colors duration-300`}
          >
            {step}
          </div>
          {index < steps.length - 1 && (
            <div
              className={`h-1 w-16 rounded ${
                currentStep > step ? "bg-brand-blue" : "bg-gray-200"
              } transition-colors duration-300`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// Layout Utama (Logika tidak berubah, hanya struktur JSX yang diubah)
const BookingLayout = () => {
  const { id } = useParams();
  const location = useLocation();
  const [item, setItem] = useState(null);
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const allItems = [
      ...mockLandingData.mostPicked,
      ...mockLandingData.categories.flatMap((cat) => cat.items),
    ];
    const foundItem = allItems.find((i) => i._id === id);
    setItem(foundItem);

    if (location.pathname.includes("/pay")) {
      setCurrentStep(2);
    } else if (location.pathname.includes("/confirm")) {
      // Ganti ke /confirm sesuai rute Anda
      setCurrentStep(3);
    } else {
      setCurrentStep(1);
    }
  }, [id, location.pathname]);

  if (!item) return <div>Loading...</div>;

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="py-8 bg-white border-b">
        <div className="container mx-auto text-center">
          <Link to="/" className="text-2xl font-medium">
            <span className="text-brand-blue">Stay</span>
            <span className="text-brand-dark-blue">cation</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto py-12">
        {/* === PERUBAHAN 2: Logika untuk menampilkan kartu atau tidak === */}
        {/* Tampilkan kartu HANYA untuk step 1 dan 2 */}
        {currentStep < 3 ? (
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {/* Layout untuk Step 1 */}
            {currentStep === 1 && (
              <div className="flex flex-col md:flex-row">
                <div className="w-full md:w-1/2 md:pr-10 md:border-r md:border-gray-200">
                  <ItemPreviewCard item={item} />
                </div>
                <div className="w-full md:w-1/2 md:pl-10 mt-8 md:mt-0">
                  <Outlet />
                </div>
              </div>
            )}
            {/* Layout untuk Step 2 */}
            {currentStep === 2 && (
              <div>
                <Outlet />
              </div>
            )}
            {/* Tombol-tombol */}
            {currentStep === 1 && (
              <div className="mt-12 pt-8 space-y-4 flex flex-col items-center">
                <button
                  type="submit"
                  form="booking-form"
                  className="w-full max-w-xs bg-brand-blue text-white font-semibold py-3 rounded-lg shadow-lg"
                >
                  Continue
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="w-full max-w-xs bg-gray-200 text-brand-dark-blue font-semibold py-3 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            )}
            {currentStep === 2 && (
              <div className="mt-12 pt-8 space-y-4 flex flex-col items-center">
                <button
                  type="submit"
                  form="payment-form"
                  className="w-full max-w-xs bg-brand-blue text-white font-semibold py-3 rounded-lg shadow-lg"
                >
                  Confirm Payment
                </button>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="w-full max-w-xs bg-gray-200 text-brand-dark-blue font-semibold py-3 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        ) : (
          // Untuk Step 3, langsung render Outlet tanpa kartu pembungkus
          <div className="mt-10">
            <Outlet />
          </div>
        )}
      </main>
    </div>
  );
};

export default BookingLayout;
