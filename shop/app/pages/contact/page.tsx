
import FormSectionPlain from "@/app/components/FormSectionPlain";
import Image from "next/image";



const ContactUsPlain = () => {

    
    
  return (
    <>
      <section className="section-padding pb-0 h-full w-full">
        <div className="head lg:block hidden w-full ">
          <h1 className="font-[700] text-[36px] mb-2">Let’s Talk!</h1>
          <p className="font-[400] text-[20px] line-height-[150%] self-stretch order-1 max-w-3/4">
            We're Dedicated to help businesses like yours stand out from the
            competition and reach your target audience in innovative and
            impactful ways.
          </p>
          <div className="flex justify-end  ">
            <Image
              src="/contact/contact1.png"
              alt=""
              height={400}
              width={400}
              className="absolute  left-0  "
            />
            <Image
              src="/contact/contact2.png"
              alt=""
              height={400}
              width={400}
              className="right-0 "
            />
          </div>
        </div>
        <div className="lg:hidden">
          <Image src="/contact/contact1.png" alt="" height={400} width={400}   />

          <h1 className="font-[700] text-[36px] mb-2">Let’s Talk!</h1>
          <p className="font-[400] text-[20px] line-height-[150%] self-stretch order-1">
            We're Dedicated to help businesses like yours stand out from the
            competition and reach your target audience in innovative and
            impactful ways.
          </p>
          <Image src="/contact/contact2.png" alt="" height={400} width={400} />
        </div>
        <div className="head-medium "></div>
           <FormSectionPlain />
      </section>

   
    </>
  );
};
export default ContactUsPlain;
