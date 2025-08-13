// src/components/ItemCard.jsx (SETELAH ANIMASI)

import React from "react";
import { Link } from "react-router-dom";

const ItemCard = ({ _id, imageUrl, name, location, isPopular = false }) => {
  return (
    // 1. Tambahkan 'group' dan transisi pada Link
    <Link
      to={`/properties/${_id}`}
      className="flex-shrink-0 group transition-transform duration-300 ease-in-out
                 hover:-translate-y-2" // <-- Efek mengangkat seluruh kartu
    >
      {/* Container untuk gambar */}
      <div className="relative rounded-xl overflow-hidden shadow-md h-48">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover
                     transition-transform duration-300 ease-in-out // 2. Tambahkan transisi untuk gambar
                     group-hover:scale-105" // <-- Efek zoom saat 'group' (Link) di-hover
        />
        {isPopular && (
          <div className="absolute top-0 right-0 bg-brand-pink text-white text-xs font-semibold px-4 py-2 rounded-bl-xl z-10">
            Popular Choice
          </div>
        )}
      </div>
      {/* Container untuk teks (tidak perlu diubah) */}
      <div className="mt-3">
        <h3 className="font-medium text-brand-dark-blue">{name}</h3>
        <p className="text-sm text-brand-gray">{location}</p>
      </div>
    </Link>
  );
};

export default ItemCard;
