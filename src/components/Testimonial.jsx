import React from "react";
import { StarIcon } from "@heroicons/react/24/solid";

const Testimonial = ({ data }) => {
  return (
    <section id="testimonial" className="px-[150px] mt-24">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Kolom Kiri: Gambar */}
        <div className="relative h-[480px] w-full">
          {/* Lapisan belakang */}
          <div className="absolute top-4 left-4 w-full h-full bg-gray-100 rounded-bl-special-curve rounded-tr-special-curve -z-10"></div>
          {/* Gambar utama */}
          <img
            src={data.imageUrl}
            alt="Testimonial family"
            className="absolute inset-0 w-full h-full object-cover rounded-bl-special-curve rounded-tr-special-curve z-10"
          />
        </div>

        {/* Kolom Kanan: Teks */}
        <div className="lg:pl-10">
          <h2 className="text-2xl font-semibold text-brand-dark-blue mb-2">
            {data.title}
          </h2>
          {/* Bintang Rating */}
          <div className="flex">
            {[...Array(data.rating)].map((_, i) => (
              <StarIcon key={i} className="h-7 w-7 text-yellow-400" />
            ))}
          </div>
          <h3 className="mt-4 text-2xl md:text-3xl font-medium text-brand-dark-blue leading-relaxed">
            {data.quote}
          </h3>
          <p className="mt-4 text-base text-brand-gray">{`${data.author}, ${data.role}`}</p>
          <button className="mt-8 bg-brand-blue text-white font-semibold px-8 py-3 rounded-md shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1">
            Read Their Story
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
