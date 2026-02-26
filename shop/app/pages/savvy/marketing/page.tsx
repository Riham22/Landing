"use client";
import ExploreProjects from "@/app/components/ExploreProjects";
import FormSection from "@/app/components/FormSection";
import MethodologySection from "@/app/components/MethdologySection";
import PageHeadSection from "@/app/components/PageHeadSection";
import ScenariosSection from "@/app/components/ScenariosSection";
import WhatWeDoSection from "@/app/components/WhatWeDoSection";
import XBranding from "@/app/components/XBranding";
import { motion } from "motion/react";
import Image from "next/image";
const methodologies = [
  {
    title: "Scientifically Driven",
    description:
      "Our pursuit of technical leadership is grounded in understanding business environments and human behavior.",
    image: "/marketing/method1.jpg",
    dotColor: "yellow",
  },
  {
    title: "Strategy Based",
    description:
      "Every action we take is a deliberate step forward in our clients’ journey towards achieving objectives.",
    image: "/marketing/method2.jpg",
    dotColor: "blue",
  },
  {
    title: "Meticulous Execution",
    description:
      "Our team delivers meticulously crafted solutions that exceed expectations with a commitment to excellence.",
    image: "/marketing/method3.jpg",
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

const Integration = () => {
  return (
    <>
      <div className="relative">
        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={floatAnimation.transition}
        >
          <Image src="/blue9.png" alt="" height={120} width={120} />
        </motion.div>

        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={{ ...floatAnimation.transition, delay: 1 }}
        >
          <Image src="/yell11.png" alt="" height={120} width={120} />
        </motion.div>

        <PageHeadSection
          title="Integrated Marketing Communications Management"
          content="We help brands amplify their voices. Being a communications agency, our core function is to help brands deliver its messages through all different communication channels to ensure the healthy growth of our clients brand equities while achieving its business goals."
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
      <FormSection img="/MarketingVector.png" />
    </>
  );
};
export default Integration;
