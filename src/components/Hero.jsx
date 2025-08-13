// File: src/components/Hero.jsx

import React from "react";
import {
  BriefcaseIcon,
  CameraIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

const Hero = () => {
  const stats = [
    { count: "80,872", label: "Travellers" },
    { count: "824", label: "Treasure" },
    { count: "1,361", label: "Cities" },
  ];

  const icons = [
    <BriefcaseIcon key="traveler" className="h-8 w-8 text-brand-gray" />,
    <CameraIcon key="treasure" className="h-8 w-8 text-brand-gray" />,
    <MapPinIcon key="cities" className="h-8 w-8 text-brand-gray" />,
  ];

  return (
    <section className="px-[150px] mt-[60px]">
      {/* UBAH BAGIAN CONTAINER GRID DI BAWAH INI */}
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Kolom Kiri: Teks dan Tombol */}
        <div className="lg:pr-10 pt-10">
          {" "}
          {/* Memberi sedikit padding atas agar tidak terlalu mepet */}
          <h1 className="text-4xl md:text-5xl font-bold text-brand-dark-blue leading-tight">
            Forget Busy Work,
            <br />
            Start Next Vacation
          </h1>
          <p className="mt-4 text-base text-brand-gray">
            We provide what you need to enjoy your holiday with family. Time to
            make another memorable moments.
          </p>
          <a
            href="#categories" // <-- Arahkan ke ID
            className="inline-block mt-8 bg-brand-blue text-white font-semibold px-8 py-3 rounded-md shadow-lg hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1"
          >
            Show me now
          </a>
          {/* Statistik */}
          <div className="flex items-center space-x-12 mt-16">
            {stats.map((stat, index) => (
              <div key={index} className="flex items-center space-x-3">
                {icons[index]}
                <div>
                  <span className="font-semibold text-brand-dark-blue">
                    {stat.count}
                  </span>
                  <span className="text-brand-gray ml-1">{stat.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Kolom Kanan: Gambar dengan Bentuk dan Ukuran Kustom */}
        <div className="hidden lg:block relative h-[510px]">
          {" "}
          {/* Memberi tinggi tetap pada container gambar */}
          <img
            src="/images/hero.jpg"
            alt="Beautiful villa with a swimming pool"
            className="absolute inset-0 w-520px h-416px object-cover rounded-3xl rounded-tl-extra-large z-10"
          />
          {/* Elemen Latar Belakang */}
          <div className="absolute -bottom-4 -left-4 w-515 h-402 bg-gray-100 rounded-3xl rounded-tl-extra-large -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
