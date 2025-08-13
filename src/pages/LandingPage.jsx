// File: src/pages/LandingPage.jsx
import React from "react";
import { mockLandingData } from "../data/mockData";
import Header from "../components/Header";
import Hero from "../components/Hero";
import PropertyCard from "../components/PropertyCard";
import Categories from "../components/Categories";
import Footer from "../components/Footer";
import Testimonial from "../components/Testimonial";

const LandingPage = () => {
  const { mostPicked, categories, testimonial } = mockLandingData;

  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />

        <section className="px-[155px] mt-24">
          <h3 className="text-[22px] font-medium text-brand-dark-blue text-left mb-6">
            Most Picked
          </h3>
          {/* INI BAGIAN UTAMA PERUBAHAN LAYOUT */}
          <div className="grid grid-rows-2 grid-cols-3 gap-6 h-[460px]">
            {/* Kartu pertama yang tinggi, membentang 2 baris */}
            <PropertyCard
              _id={mostPicked[0]._id}
              className="row-span-2"
              imageUrl={mostPicked[0].imageUrl}
              price={mostPicked[0].price}
              name={mostPicked[0].name}
              location={mostPicked[0].location}
            />
            {/* Sisa 4 kartu berikutnya */}
            {mostPicked.slice(1, 5).map((item) => (
              <PropertyCard
                _id={item._id}
                key={item._id}
                imageUrl={item.imageUrl}
                price={item.price}
                name={item.name}
                location={item.location}
              />
            ))}
          </div>
        </section>

        {categories.map((category) => (
          <Categories key={category._id} data={category} />
        ))}

        <Testimonial data={testimonial} />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
