import Image from "next/image";
import EyeArt from "./EyeArt";

const Footer = () => {
  return (
    <footer className="px-10 bg-background pt-[40px] md:pt-[64px] lg:pt-[96px]  mx-auto   relative overflow-hidden ">
      <div className="  relative mx-auto z-10 w-full max-w-full ">
        <div className="grid lg:grid-cols-2 grid-cols-1 lg:grid-rows-1 gap-4  mb-[24px] md:mb-12 lg:mb-14">
          <div className="flex-1 mb-4 col-span-1 ">
            <div className=" relative flex d-inline mb-4 md:mb-5">
              <div className=" ">
                <span className="  text-[36px] md:text-[48px] lg:text-[54.45px] font-bold leading-[100%] ">
                  MKY
                  <br />
                  COMM
                </span>

                <div className="h-5 w-5 bg-[#FFE70B] inline-block rounded-full mx-1"></div>
              </div>

              <EyeArt />
            </div>
            <p className="text-[16px] md:text-[20px] text-muted-foreground leading-[150%]  max-w-[466.706px] p-0">
              MKYCOMM Where strategic brilliance meets creative force. Elevating
              brands with unmatched precision and insight.
            </p>
          </div>

          <div className="lg:col-span-1   grid grid-cols-3 grid-rows-4  justify-between items-start gap-y-3 md:gap-y-4 justify-items-start ">
            <h4 className="  col-span-2 row-span-1 text-[24px] md:text-[36px] font-medium text-foreground leading-[105%] ">
              Company
            </h4>
            <h4 className=" col-span-1 row-span-1 text-[24px] md:text-[36px] font-medium text-foreground leading-[105%] ">
              Social
            </h4>{" "}
            <a
              href="#"
              className="row-span-1 col-span-2 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              MeetMKYCOMM
            </a>
            <a
              href="#"
              className="row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              Instagram
            </a>
            <a
              href="#"
              className=" row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              Our Work
            </a>
            <a
              href="#"
              className="row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              Our Savvy
            </a>
            <a
              href="#"
              className="row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              Facebook
            </a>
            <a
              href="#"
              className="row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              Let's Talk
            </a>
            <a
              href="#"
              className="row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              Careers
            </a>
            <a
              href="#"
              className="row-span-1 col-span-1 footer-link text-[10px] md:text-[12px] lg:text-[16px]"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="flex flex-col  justify-between lg:flex-row lg:items-center gap-[24px] md:gap-4 lg:gap-8 mb-[24px] lg:mr-20 md:mb-4">
          <h4 className="text-[20px] md:text-3xl lg:text-4xl font-medium text-foreground leading-[105%]">
            We are Located At
          </h4>
          <div className="flex flex-wrap gap-4">
            <span className="inline-flex items-center gap-2">
              <span className="w-[8px] md:w-8 lg:h-8 h-[8px] md:h-8 rounded-full bg-primary" />
              <span className="text-[10px] md:text-[14px] lg:text-xl text-foreground leading-[150%]">
                CAI
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-[8px] md:w-8 lg:h-8 h-[8px] md:h-8 rounded-full bg-secondary" />
              <span className="text-[10px] md:text-[14px] lg:text-xl text-foreground leading-[150%]">
                RYD
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-[8px] md:w-8 lg:h-8 h-[8px] md:h-8 rounded-full bg-primary" />
              <span className="text-[10px] md:text-[14px] lg:text-xl text-foreground leading-[150%]">
                LDN
              </span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-[8px] md:w-8 lg:h-8 h-[8px] md:h-8 rounded-full bg-secondary" />
              <span className="text-[10px] md:text-[14px] lg:text-xl text-foreground leading-[150%]">
                NY
              </span>
            </span>
          </div>
        </div>

        <div className="border-t border-black/50 pt-[24px]  md:pt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-[24px] md:gap-4">
            <p className="text-[14px] md:text-xl font-extralight text-foreground text-center md:text-left">
              © 2026 MKYCOMM. All right reserved
            </p>
            <a
              href="#"
              className="text-[14px] md:text-xl font-extralight text-foreground hover:text-primary transition-colors"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>

      <div className="relative  lg:-bottom-45 -bottom-12 right-0 left-0 pointer-events-none z-200   mx-auto text-center">
        <h2 className="font-logo lg:text-[232.2px]  text-[80px] font-bold leading-[100%] text-foreground opacity-100 mx-auto">
          {" "}
          MKYCOMM
        </h2>
      </div>
    </footer>
  );
};

export default Footer;
