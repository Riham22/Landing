"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { div } from "motion/react-client";

const vibe = [
  { type: "image", url: "/careers/vibe1/1.png" },
  { type: "image", url: "/careers/vibe1/2.png" },
  { type: "image", url: "/careers/vibe1/3.png" },
  { type: "image", url: "/careers/vibe1/4.png" },
  { type: "image", url: "/careers/vibe2/1.png" },
  { type: "image", url: "/careers/vibe2/2.png" },
  { type: "image", url: "/careers/vibe2/3.png" },
  { type: "image", url: "/careers/vibe2/4.png" },
  { type: "image", url: "/careers/vibe3/1.png" },
  { type: "image", url: "/careers/vibe3/2.png" },
  { type: "image", url: "/careers/vibe3/3.png" },
  { type: "image", url: "/careers/vibe3/4.png" },
];
const vibeOne = [
  { type: "image", url: "/careers/vibe1/1.png" },
  { type: "image", url: "/careers/vibe1/2.png" },
  { type: "image", url: "/careers/vibe1/3.png" },
  { type: "image", url: "/careers/vibe1/4.png" },
];

const vibeTwo = [
  { type: "image", url: "/careers/vibe2/1.png" },
  { type: "image", url: "/careers/vibe2/2.png" },
  { type: "image", url: "/careers/vibe2/3.png" },
  { type: "image", url: "/careers/vibe2/4.png" },
];

const vibeThird = [
  { type: "image", url: "/careers/vibe3/1.png" },
  { type: "image", url: "/careers/vibe3/2.png" },
  { type: "image", url: "/careers/vibe3/3.png" },
  { type: "image", url: "/careers/vibe3/4.png" },
];

const VibeCard = ({ item }: any) => {
  return (
    <div className="bg-gray-800 rounded-[30px] h-[350px] overflow-hidden shadow-xl grayscale hover:grayscale-0 transition-all duration-500">
      <img
        src={item.url}
        alt="Team Member"
        className="w-full h-full object-cover"
      />
    </div>
  );
};

const OurVibe = () => {
  return (
    <section className="section-padding bg-black   overflow-hidden">
      <div className="max-w-[1200px] mb-12">
        <h2 className="text-white text-4xl font-bold mb-4 font-['Montserrat']">
          Our Vibe
        </h2>
        <div className="text-gray-400 max-w-md space-y-1">
          <p>Some lyrics stay because they feel real.</p>
          <p>In our office, these lyrics reflect who we are.</p>
          <p>Catch Our Vibe!</p>
        </div>
      </div>

      <div className="md:hidden">
        {vibeOne.map((o, index) => (
          <div key={index} className="grid">
            <VibeCard item={o} />
          </div>
        ))}
        {vibeTwo.map((o, index) => (
          <div key={index} className="grid -pl-140">
            <VibeCard item={o} />
          </div>
        ))}
        {vibeThird.map((o, index) => (
          <div key={index} className="grid">
            <VibeCard item={o} />
          </div>
        ))}
      </div>

      <div className="hidden md:grid grid-cols-4 gap-6">
        {vibe.map((item, idx) => (
          <VibeCard key={idx} item={item} />
        ))}
      </div>
    </section>
  );
};

export default OurVibe;
