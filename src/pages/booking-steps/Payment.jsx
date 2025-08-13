// src/pages/booking-steps/Payment.jsx (HANYA LAYOUT YANG DIPERBAIKI)

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useBooking } from "../../contexts/BookingContext";
import { mockLandingData } from "../../data/mockData";

// Impor logo bank Anda
import IconBCA from "../../assets/images/logo-bca.png"; // Pastikan path ini benar
import IconMandiri from "../../assets/images/logo-mandiri.png"; // Pastikan path ini benar

// Helper untuk format mata uang
const formatCurrency = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(number);
};

// Komponen input field yang bisa digunakan kembali
function InputField({ label, name, placeholder, type = "text", onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-brand-dark-blue mb-2">
        {label}
      </label>
      <input
        type={type}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full bg-gray-100 border border-gray-200 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-blue text-gray-900 placeholder:text-gray-400 ${
          type === "file" && "py-2"
        }`}
      />
    </div>
  );
}

const Payment = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { bookingData } = useBooking();
  const [item, setItem] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState({
    proofOfPayment: null,
    bankName: "",
    senderName: "",
  });

  useEffect(() => {
    const allItems = [
      ...mockLandingData.mostPicked,
      ...mockLandingData.categories.flatMap((cat) => cat.items),
    ];
    const foundItem = allItems.find((i) => i._id === id);
    setItem(foundItem);
  }, [id]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setPaymentDetails((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (
      !paymentDetails.proofOfPayment ||
      !paymentDetails.bankName ||
      !paymentDetails.senderName
    ) {
      alert("Please complete the payment form and upload your proof.");
      return;
    }
    console.log("Payment submitted:", paymentDetails);
    navigate("../confirm", { relative: "path" });
  };

  if (!item || !bookingData.duration) {
    return <div className="text-center">Loading payment information...</div>;
  }

  const subTotal = item.price * bookingData.duration;
  const tax = subTotal * 0.1;
  const total = subTotal + tax;

  return (
    <form id="payment-form" onSubmit={handleConfirmPayment}>
      <div className="flex flex-col md:flex-row gap-12">
        {/* Kolom Kiri: Rincian Transfer DAN INFO BANK */}
        <div className="w-full md:w-1/2 space-y-6">
          <h3 className="font-semibold text-brand-dark-blue">
            Transfer Pembayaran:
          </h3>
          <div className="text-brand-gray space-y-1">
            <p>
              Tax: <span className="font-medium text-brand-dark-blue">10%</span>
            </p>
            <p>
              Sub total:{" "}
              <span className="font-medium text-brand-dark-blue">
                {formatCurrency(subTotal)}
              </span>
            </p>
            <p className="font-semibold">
              Total:{" "}
              <span className="text-brand-dark-blue">
                {formatCurrency(total)}
              </span>
            </p>
          </div>
          {/* === BLOK BANK SEKARANG ADA DI SINI === */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <img
                src={IconBCA}
                alt="BCA Logo"
                className="h-6 object-contain"
              />
              <div>
                <p className="font-medium text-brand-dark-blue">
                  Bank Central Asia
                </p>
                <p className="text-sm text-brand-gray">6282070835</p>
                <p className="text-sm text-brand-gray">Adam Adrian Yulianto</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <img
                src={IconMandiri}
                alt="Mandiri Logo"
                className="h-8 object-contain"
              />
              <div>
                <p className="font-medium text-brand-dark-blue">Bank Mandiri</p>
                <p className="text-sm text-brand-gray">6282070835</p>
                <p className="text-sm text-brand-gray">Adam Adrian Yulianto</p>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: HANYA FORM UPLOAD */}
        <div className="w-full md:w-1/2 space-y-6">
          <h3 className="font-semibold text-brand-dark-blue">
            Upload Bukti Transfer
          </h3>
          <InputField
            label="Upload Bukti Transfer"
            name="proofOfPayment"
            type="file"
            onChange={handleChange}
          />
          <InputField
            label="Asal Bank"
            name="bankName"
            placeholder="Nama bank"
            onChange={handleChange}
          />
          <InputField
            label="Nama Pengirim"
            name="senderName"
            placeholder="Nama akun bank"
            onChange={handleChange}
          />
        </div>
      </div>
    </form>
  );
};

export default Payment;
