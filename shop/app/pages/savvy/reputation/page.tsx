'use client';
import ExploreProjects from "@/app/components/ExploreProjects";
import FormSection from "@/app/components/FormSection";
import HeroInReputation from "@/app/components/HeroInReptation";
import NarrativeControlSection from "@/app/components/NarrativeControlSection";
import PageHeadSection from "@/app/components/PageHeadSection";
import ScenariosSection from "@/app/components/ScenariosSection";
import WhatWeDoSection from "@/app/components/WhatWeDoSection";
import { motion } from "motion/react";
import Image from "next/image";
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

const Reputation = () => {
  return (
    <>

      <div className="relative lg:flex flex-col">


        <motion.div
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={floatAnimation.transition}
        >
          <Image src='/blue4.png' alt="" height={120} width={120} />
        </motion.div>


        <motion.div
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
          animate={floatAnimation.animate}
          transition={{ ...floatAnimation.transition, delay: 1 }}
        >
          <Image src='/yell9.png' alt="" height={420} width={420} />
        </motion.div>


        <PageHeadSection
          title='Reputation & Public Opinion Management'
          content='We shape shift cultures, enforce ideologies, and monitor changes. From social listening to trends management to crisis management, we manage brands reputation to ensure its sustainability and coherence with cultures and values.'
        />
      </div>
          
       <HeroInReputation/>

       <WhatWeDoSection/>
        <ScenariosSection/>
       <NarrativeControlSection/>
       <ExploreProjects/>
        <FormSection img='/ReputationVector.png'/>
</>
    );
};
export default Reputation;