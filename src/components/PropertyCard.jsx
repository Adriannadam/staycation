// File: src/components/PropertyCard.jsx (FIXED)
import React from "react";
import { Link } from "react-router-dom";

const formatCurrency = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  })
    .format(number)
    .replace("Rp", "Rp. ");
};

const PropertyCard = ({ _id, className, imageUrl, price, name, location }) => {
  return (
    // 'group' sudah ada, ini bagus!
    // Kita tambahkan 'overflow-hidden' untuk "memotong" gambar yang akan zoom.
    <Link
      to={`/properties/${_id}`}
      className={`relative rounded-xl overflow-hidden shadow-lg group ${className}`}
    >
      {/* Gambar sebagai latar belakang */}
      <img
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover 
                   transition-transform duration-500 ease-in-out // 1. Tambahkan transisi untuk gambar
                   group-hover:scale-110" // 2. Saat 'group' (Link) di-hover, gambar membesar
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent
                   transition-opacity duration-300 // 3. Tambahkan transisi untuk overlay
                   group-hover:from-black/70" // 4. Buat gradient sedikit lebih gelap saat hover
      ></div>

      {/* Teks nama dan lokasi (tidak perlu diubah) */}
      <div className="absolute bottom-0 left-0 p-4">
        <h3 className="font-semibold text-white text-lg">{name}</h3>
        <p className="text-sm text-gray-300">{location}</p>
      </div>

      {/* Label harga (tidak perlu diubah) */}
      <div className="absolute top-0 right-0 bg-brand-pink text-white text-sm font-medium px-4 py-2 rounded-bl-xl z-10">
        {formatCurrency(price)}
        <span className="font-light">/night</span>
      </div>
    </Link>
  );
};

export default PropertyCard;
