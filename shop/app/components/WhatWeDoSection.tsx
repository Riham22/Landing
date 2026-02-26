
'use client';
import React, { useState, useEffect } from "react";

const items = [
  "Brand Architecture",
  "Visual Identity",
  "Brand Strategy",
  "Market Research",
  "Digital Presence",
  "Content Creation",
  "Public Relations",
  "Brand Voice",
];

const gridSlots = Array.from({ length: 16 });

const WhatWeDoSection = () => {
  const [cols, setCols] = useState(4);

  useEffect(() => {
    const updateCols = () => {
      setCols(window.innerWidth >= 1024 ? 8 : 4);
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  return (
    <section className="w-full bg-black py-12 md:py-16 lg:py-[48px]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-[120px]">
        <h2 className="font-['Montserrat'] text-2xl md:text-3xl lg:text-[36px] font-bold text-white leading-[105%] mb-8 lg:mb-14">
          What we do?
        </h2>

        <div className="grid grid-cols-4 lg:grid-cols-8 gap-0">
          {gridSlots.map((_, index) => {
            const row = Math.floor(index / cols);
            const col = index % cols;
            
            const isContentSquare = (row + col) % 2 === 0;

            const itemIndex = isContentSquare ? Math.floor(index / 2) : -1;
            const currentItem = (itemIndex !== -1 && itemIndex < items.length) ? items[itemIndex] : null;

            const dotColor = itemIndex % 2 === 0 ? "#FFE70B" : "#000FFF";

            return (
              <div
                key={index}
                className="aspect-square flex items-center justify-center p-2"
              >
                {isContentSquare && currentItem && (
                  <div className="flex flex-col items-center w-full">
                    <div className="mb-3">
                      <div
                        className="w-5 h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 rounded-full"
                        style={{ backgroundColor: dotColor }}
                      />
                    </div>
                    <h3 className="font-['Montserrat'] text-[10px] md:text-sm lg:text-[14px] xl:text-[16px] font-normal text-white leading-[120%] text-center break-words">
                      {currentItem}
                    </h3>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDoSection;