'use client';


import FormSectionPlain from "@/app/components/FormSectionPlain";
import JoinOurTeam from "@/app/components/JoinOurTeam";
import MethodologySection from "@/app/components/MethdologySection";
import OurVibe from "@/app/components/OurVibes";
import Image from "next/image";

const methodologies = [
  {
    title: "We Scale",
    description:
      "Built from scratch, we believe that great things happen only when nurtured right. Hence, We always ensure the smooth development of our team members while aligning each team member life goals with the agency vision, We aim at achieving triumph.",
    image: "/8.jpeg",
    dotColor: "yellow",
  },
  {
    title: "We Care",
    description:
      "Built from scratch, we believe that great things happen only when nurtured right. Hence, We always ensure the smooth development of our team members while aligning each team member life goals with the agency vision, We aim at achieving triumph.",
    image: "/7.jpeg",
    dotColor: "blue",
  },
];

const Careers = () => {
  return (
    <>
      <section className="section-padding pb-0 h-full w-full">
        <div className="head lg:block hidden w-full ">
          <h1 className="font-[700] text-[36px] mb-2">Who We Look For</h1>
          <p className="font-[400] text-[20px] line-height-[150%] self-stretch order-1 max-w-3/4">
            Those who dream, those who wake up everyday with a passion for
            leaving their marks. Those who love to laugh and sip on their cup of
            coffee while juggling the creative works. If you are a creative,
            with a carefree spirit, Let’s talk!
          </p>
          <div className="flex justify-end  ">
            <Image
              src="/careers/large1.png"
              alt=""
              height={600}
              width={700}
              className="absolute  left-0  "
            />
            <Image
              src="/careers/large2.png"
              alt=""
              height={300}
              width={400}
              className="right-0 "
            />
          </div>
        </div>
        <div className="lg:hidden">
          <Image src="/careers/1.png" alt="" height={400} width={400} />

          <h1 className="font-[700] text-[36px] mb-2">Let’s Talk!</h1>
          <p className="font-[400] text-[20px] line-height-[150%] self-stretch order-1">
            We're Dedicated to help businesses like yours stand out from the
            competition and reach your target audience in innovative and
            impactful ways.
          </p>
          <Image src="/careers/2.png" alt="" height={400} width={400} />
        </div>
        <div>
          {methodologies.map((o, index) => (
            <span key={index}>
              <MethodologySection
                title={o.title}
                description={o.description}
                image={o.image}
                dotColor={o.dotColor}
                index={index}
              />
            </span>
          ))}
        </div>

        <section className="py-40">

          <h1 className="font-[700] text-[36px] leading-[105%] flex justify-end align-middle my-2">
            <span className="bg-[#000fff] inline-block rounded-[50%] w-8 h-8 mx-2"></span>
            Our Pull Offs
          </h1>
          <div className="flex justify-between align-middle   ">
            <div className="text-part flex flex-col justify-around align-start py-4">
              <h3 className="leading-[110%] text-[32px] font-[700]">
                Countries
              </h3>
              <p className="text-[20px] font-[400]">
                Serving Across 15 Countries
              </p>
            </div>
            <h1 className="text-[96px] font-bold">+15</h1>
          </div>
          <hr className="my-10" />
        </section>
       

      </section>
      <JoinOurTeam/>
      <OurVibe/>
    </>
  );
};
export default Careers;
