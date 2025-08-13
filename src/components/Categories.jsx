// File: src/components/Categories.jsx
import React from "react";
import ItemCard from "./ItemCard";

const Categories = ({ data, id }) => {
  if (!data || !data.items) return null;

  return (
    <section id="categories" className="px-[150px] mt-16">
      <h2 className="text-2xl font-semibold text-brand-dark-blue mb-5">
        {data.name}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.items.map((item) => (
          // TAMBAHKAN _id DI SINI
          <ItemCard
            _id={item._id}
            key={item._id}
            imageUrl={item.imageUrl}
            name={item.name}
            location={item.location}
            isPopular={item.isPopular}
          />
        ))}
      </div>
    </section>
  );
};

export default Categories;
