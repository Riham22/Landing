'use client';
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
    image: "/design/method1.jpg",
    dotColor: "yellow",
  },
  {
    title: "Strategy Based",
    description:
      "Every action we take is a deliberate step forward in our clients' journey towards achieving objectives.",
    image: "/design/method2.jpg",
    dotColor: "blue",
  },
  {
    title: "Meticulous Execution",
    description:
      "Our team delivers meticulously crafted solutions that exceed expectations with a commitment to excellence.",
    image: "/design/method3.jpg",
    dotColor: "yellow",
  },
];

const floatAnimation = {
  animate: { x: [0, 10, 0], y: [0, -8, 0] },
  transition: { duration: 5, repeat: Infinity, ease: "easeInOut" as const,  },
};

const WebDesign = () => {
  return (
    <>
      {/* Page head with decorative blobs — overflow hidden so they don't cause scroll */}
      <div className="relative overflow-hidden">

        {/* Top-left yellow leaf — large, partially off-screen */}
        <motion.div
          className="absolute -top-8 -left-10 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={floatAnimation.transition}
        >
          <Image src="/yell3.png" alt="" height={280} width={280} />
        </motion.div>

        {/* Bottom-right blue plant — large, partially off-screen */}
        <motion.div
          className="absolute -bottom-16 -right-10 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={{ ...floatAnimation.transition, delay: 1.5 }}
        >
          <Image src="/blue2.png" alt="" height={320} width={320} />
        </motion.div>

        {/* Extra yellow dot near top-right of the leaf area (matches the design) */}
        <motion.div
          className="absolute top-[38%] left-[38%] z-10 pointer-events-none"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-5 h-5 rounded-full bg-white" />
        </motion.div>

        <PageHeadSection
          title="Web Design & Development"
          content="We are the architects of the site! We build websites that load fast, feel seamless, and move your brand forward on every click. Our custom-coded websites are designed with purpose, ensuring they are user-friendly, aligned with your brand, and optimized for performance. Secure, scalable, and built to drive results for your business."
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
      <FormSection img="/WebVector.png" />
    </>
  );
};

export default WebDesign;