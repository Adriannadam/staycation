import React from "react";
import { useNavigate } from "react-router-dom";
import { useBooking } from "../../contexts/BookingContext";

// Komponen kecil untuk input
const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) => (
  <div>
    <label className="block text-sm font-medium text-brand-dark-blue mb-2">
      {label}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-gray-200 border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-brand-blue text-brand-dark-blue"
    />
  </div>
);

const BookingInfo = () => {
  const navigate = useNavigate();
  const { bookingData, setBookingData } = useBooking();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContinue = (e) => {
    e.preventDefault();
    navigate("../pay", { relative: "path" });
  };

  return (
    <form id="booking-form" onSubmit={handleContinue} className="space-y-6">
      <InputField
        label="First Name"
        name="firstName"
        value={bookingData.firstName}
        onChange={handleChange}
        placeholder="Please type here ..."
      />
      <InputField
        label="Last Name"
        name="lastName"
        value={bookingData.lastName}
        onChange={handleChange}
        placeholder="Please type here ..."
      />
      <InputField
        label="Email Address"
        name="email"
        value={bookingData.email}
        onChange={handleChange}
        placeholder="Please type here ..."
        type="email"
      />
      <InputField
        label="Phone Number"
        name="phone"
        value={bookingData.phone}
        onChange={handleChange}
        placeholder="Please type here ..."
        type="tel"
      />
    </form>
  );
};

export default BookingInfo;
