// File: src/components/TestimonialDetail.jsx
import React from "react";
// Anda bisa menggunakan Heroicons lagi jika mau, atau impor file SVG seperti sebelumnya
import { StarIcon } from "@heroicons/react/24/solid";

const TestimonialDetail = ({ data }) => {
  if (!data) {
    return null;
  }

  return (
    // Gunakan kelas yang sesuai dengan desain Detail Page
    <div className="flex items-center mt-20 mb-24">
      {/* Kolom Kiri: Gambar Testimonial */}
      <div className="w-5/12 pr-10">
        <div className="relative">
          {/* Bentuk dekoratif di belakang */}
          <div className="absolute bg-gray-200 w-full h-full top-[-15px] left-[15px] rounded-2xl -z-10"></div>
          {/* Gambar utama */}
          <img
            src={data.imageUrl}
            alt="Testimonial"
            className="rounded-2xl relative"
          />
        </div>
      </div>
      {/* Kolom Kanan: Konten Testimonial */}
      <div className="w-7/12">
        <h3 className="font-medium text-xl text-brand-dark-blue">
          {data.title}
        </h3>
        {/* Rating Bintang */}
        <div className="flex items-center my-2">
          {Array.from({ length: data.rating }).map((_, index) => (
            <StarIcon key={index} className="h-6 w-6 text-yellow-400 mr-1" />
          ))}
        </div>
        <p className="text-2xl text-brand-dark-blue leading-relaxed">
          "{data.quote}"
        </p>
        <p className="text-brand-gray mt-3">
          {data.author}, {data.role}
        </p>
        <button className="bg-brand-blue text-white font-medium py-3 px-10 rounded-md mt-6 hover:bg-blue-600 transition-colors">
          Read Their Stories
        </button>
      </div>
    </div>
  );
};

export default TestimonialDetail;
