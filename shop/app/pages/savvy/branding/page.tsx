"use client";
import ExploreProjects from "@/app/components/ExploreProjects";
import FormSection from "@/app/components/FormSection";
import MethodologySection from "@/app/components/MethdologySection";
import PageHeadSection from "@/app/components/PageHeadSection";
import Image from "next/image";
import WhatWeDoSection from "@/app/components/WhatWeDoSection";
import X from "@/app/components/X";
import dynamic from "next/dynamic";
import XBranding from "@/app/components/XBranding";
import { motion } from "motion/react";
const ScenariosSection = dynamic(
  () => import("@/app/components/ScenariosSection"),
  { ssr: false },
);
const methodologies = [
  {
    title: "Scientifically Driven",
    description:
      "Our pursuit of technical leadership is grounded in understanding business environments and human behavior.",
    image: "/branding/method1.jpg",
    dotColor: "yellow",
  },
  {
    title: "Strategy Based",
    description:
      "Every action we take is a deliberate step forward in our clients’ journey towards achieving objectives.",
    image: "/branding/method2.jpg",
    dotColor: "blue",
  },
  {
    title: "Meticulous Execution",
    description:
      "Our team delivers meticulously crafted solutions that exceed expectations with a commitment to excellence.",
    image: "/branding/method3.jpg",
    dotColor: "yellow",
  },
];

const floatAnimation = {
  animate: {
    x: [0, 10, 0],
    y: [0, -5, 0],
  },
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut" as const,  
  },
};

const Branding = () => {
  return (
    <>
      <div className="relative">
        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={floatAnimation.transition}
        >
          <Image src="/blue4.png" alt="" height={120} width={120} />
        </motion.div>

        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={{ ...floatAnimation.transition, delay: 1 }}
        >
          <Image src="/blue9.png" alt="" height={120} width={120} />
        </motion.div>

        <PageHeadSection
          title="Branding Development & Management"
          content="We lead brands to its proper positionings. From research, to strategy, to design and enforcement; we develop and manage brands. Either seeking fame or exclusivity, we ensure that our brands are well positioned to match its targeted segments. Fueled by more than 8 years of experience in 4 continents, we gurantee an instant emotional connection between our brands and its audience."
        />
      </div>

      <section className="section-padding py-20 px-6 md:px-20">
        <div className="container-mky mx-auto">
          <h2 className="text-3xl md:text-5xl font-medium text-white uppercase tracking-tighter mb-16">
            Our Methodology
          </h2>

          <div className="flex flex-col gap-6">
            {methodologies.map((m, index) => (
              <MethodologySection
                key={index}
                index={index}
                title={m.title}
                description={m.description}
                image={m.image}
                dotColor={m.dotColor}
              />
            ))}
          </div>
        </div>
      </section>

      <XBranding />
      <WhatWeDoSection />
      <ScenariosSection />

      <ExploreProjects />
      <FormSection img="/BrandingVector.png" />
    </>
  );
};
export default Branding;
