// File: src/pages/DetailPage.jsx (Versi Aman)

import React from "react";
import { useParams } from "react-router-dom";
import { mockLandingData } from "../data/mockData";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImageGallery from "../components/ImageGallery";
import BookingCard from "../components/BookingCard";
import IconBedroom from "../assets/images/icon-bedroom.png";
import IconLivingroom from "../assets/images/icon-livingroom.png";
import IconBathroom from "../assets/images/icon-bathroom.png";
import IconDiningroom from "../assets/images/icon-diningroom.png";
import IconWifi from "../assets/images/icon-wifi.png";
import IconUnit from "../assets/images/icon-unit.png";
import IconRefrigerator from "../assets/images/icon-refrigerator.png";
import IconTelevision from "../assets/images/icon-television.png";
import ThingsToDo from "../components/ThingsToDo";
import TestimonialDetail from "../components/TestimonialDetail";

const featureIconMap = {
  Bedroom: IconBedroom,
  Livingroom: IconLivingroom,
  Bathroom: IconBathroom,
  Diningroom: IconDiningroom,
  "mbp/s": IconWifi, // Perhatikan nama ini sesuai dengan data Anda
  "units ready": IconUnit,
  refrigerator: IconRefrigerator,
  television: IconTelevision,
};

const DetailPage = () => {
  const { id } = useParams();

  const allItems = [
    ...mockLandingData.mostPicked,
    ...mockLandingData.categories.flatMap((cat) => cat.items),
  ];
  const item = allItems.find((i) => i._id === id);
  const testimonial = mockLandingData.testimonial;

  // Pengaman utama: jika item tidak ditemukan sama sekali
  if (!item) {
    return (
      <>
        <Header />
        <main className="px-[150px] pt-10 text-center">
          <h1 className="text-3xl font-bold">Item Not Found!</h1>
          <p>The property you are looking for does not exist.</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="container mx-auto px-4 pt-10">
        <h1 className="text-3xl font-bold text-center text-brand-dark-blue">
          {item.name}
        </h1>
        <p className="text-brand-gray text-center text-sm mb-8">
          {item.location}
        </p>

        {item.images && <ImageGallery images={item.images} />}

        {/* Layout Dua Kolom */}
        <div className="flex flex-row justify-between mt-10">
          {/* Kolom Kiri: About & Features */}
          <div className="w-7/12 pr-4">
            {/* PENGECEKAN 2: Hanya tampilkan deskripsi jika item.description ada */}
            {item.description && (
              <>
                <h3 className="font-medium text-xl text-brand-dark-blue mb-2 text-left">
                  About the place
                </h3>
                <p className="text-brand-gray leading-relaxed">
                  {item.description}
                </p>
              </>
            )}

            {item.features && (
              <div className="grid grid-cols-4 gap-y-8 mt-8">
                {item.features.map((feature) => (
                  <div
                    key={feature.name}
                    className="flex flex-col items-center text-center"
                  >
                    <img
                      src={featureIconMap[feature.name]}
                      alt={feature.name}
                      className="h-8"
                    />
                    <span className="mt-2 text-sm text-gray-500">
                      <span className="font-medium text-gray-900">
                        {feature.qty}
                      </span>{" "}
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="w-4/12">
            <BookingCard item={item} />
          </div>
        </div>
        <ThingsToDo data={item.thingsToDo} />

        <TestimonialDetail data={testimonial} />
      </main>
      <Footer />
    </>
  );
};

export default DetailPage;
