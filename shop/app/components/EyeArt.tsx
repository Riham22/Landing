"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const art = [
  { src: "/artboard.png", h: "h-[155px]" },

  { src: "/UpArt.png", h: "h-[180px]" },
  { src: "/LeftArt.png", h: "h-[180px]" },
  { src: "/DownArt.png", h: "h-[180px]" },
  { src: "/RightArt.png", h: "h-[180px]" },
];

const EyeArt = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isHovered) {
  setCurrentIndex(1);  
  interval = setInterval(() => {
    setCurrentIndex((prevIndex) => (prevIndex % (art.length - 1)) + 1);
  }, 200);
} else {
  setCurrentIndex(0); 
}

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div
      className={`relative w-[180px] text-center   ${currentIndex === 0 ? "-rotate-17" : ""} `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={art[currentIndex].src}
        alt="eye-animation"
        width={170}
        height={150}
        priority
        className={`
    transition-all duration-300 ease-in-out d-inline w-160 ${art[currentIndex].h} -m-10 self-center

    `}
      />
    </div>
  );
};

export default EyeArt;
