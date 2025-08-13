// File: src/components/ThingsToDo.jsx

import React from "react";

const ThingsToDo = ({ data }) => {
  // Jangan render apa-apa jika tidak ada data
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="mt-16">
      <h3 className="font-medium text-xl text-brand-dark-blue mb-4">
        Things to do
      </h3>
      <div className="grid grid-cols-4 gap-5">
        {data.map((thing) => (
          <div key={thing._id}>
            <div className="rounded-xl overflow-hidden h-48">
              <img
                src={thing.imageUrl}
                alt={thing.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h4 className="font-medium text-brand-dark-blue mt-3">
              {thing.name}
            </h4>
            <p className="text-sm text-brand-gray">{thing.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThingsToDo;
