import Image from 'next/image';

const Footer = () => {
  const companyLinks = [
    { label: 'MeetMKYCOMM', href: '#' },
    { label: 'Our Work', href: '#' },
    { label: "Let's Talk", href: '#' },
    { label: 'Our Savvy', href: '#' },
    { label: 'Careers', href: '#' },
  ];

  const socialLinks = [
    { label: 'Instagram', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'LinkedIn', href: '#' },
  ];

  const locations = [
    { label: 'CAI', color: 'bg-primary' },
    { label: 'RYD', color: 'bg-secondary' },
    { label: 'LDN', color: 'bg-primary' },
    { label: 'NY', color: 'bg-secondary' },
  ];

  return (
    <footer className="bg-background pt-[40px] md:pt-[64px] lg:pt-[96px] pb-[80px] md:pb-[100px] lg:pb-[140px] px-[24px] md:px-[32px] lg:px-[120px] relative overflow-hidden text-center">
      <div className="relative mx-auto z-10 w-full max-w-full md:max-w-[1152px]">
         <div className="flex flex-col lg:flex-row gap-[24px] md:gap-8 lg:gap-8 mb-[24px] md:mb-12 lg:mb-14">
           <div className="flex-1  ">
            <div className="relative mb-4 md:mb-5">
              <span className="font-logo text-[36px] md:text-[48px] lg:text-[54.45px] font-bold leading-[100%] text-foreground">
                MKY<br />COMM
              </span>
              
              <span className="absolute bottom-1 md:bottom-2 ml-1 w-[8px] md:w-[10px] lg:w-[11.62px] h-[8px] md:h-[10px] lg:h-[11.62px] rounded-full" style={{ background: '#FFE70B' }} />
             <div style={{ position: 'absolute', top: 34, left: 317, transform: 'rotate(17.33deg)' }} className="hidden lg:block">
        <Image src="/artboard.png" alt="artboard" width={231.0489} height={144.40555} />
      </div></div>
            <p className="text-[16px] md:text-[20px] text-muted-foreground leading-[150%] max-w-[466.706px] p-0">
              MKYCOMM Where strategic brilliance meets creative force. Elevating brands with unmatched precision and insight.
            </p>
          </div>

           <div className="flex-1  ">
             <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-0 mb-4">
              <h4 className="text-[24px] md:text-[36px] font-medium text-foreground leading-[105%]">
                Company
              </h4>
              <h4 className="text-[24px] md:text-[36px] font-medium text-foreground leading-[105%]">
                Social
              </h4>
            </div>

              <div className="flex flex-col md:flex-row gap-8 md:gap-14">
               <div className="flex-1 grid grid-cols-2 grid-rows-3 gap-x-3 md:gap-x-4 gap-y-3 md:gap-y-4">
                {companyLinks.map((link) => (
                  <a key={link.label} href={link.href} className="footer-link text-[10px] md:text-[12px] lg:text-[16px]">
                    {link.label}
                  </a>
                ))}
              </div>


              <div className="flex flex-col gap-3 md:gap-4">
                {socialLinks.map((link) => (
                  <a key={link.label} href={link.href} className="footer-link text-[10px] md:text-[12px] lg:text-[16px]">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>


        <div className="mb-[24px] md:mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center gap-[24px] md:gap-4 lg:gap-8 mb-[24px] md:mb-4">
            <h4 className="text-[20px] md:text-3xl lg:text-4xl font-medium text-foreground leading-[105%]">
              We are Located At
            </h4>
            <div className="flex flex-wrap gap-4">
              {locations.map((loc) => (
                <span
                  key={loc.label}
                  className="inline-flex items-center gap-2"
                >
                  <span className={`w-[8px] md:w-8 lg:h-8 h-[8px] md:h-8 rounded-full ${loc.color}`} />
                  <span className="text-[10px] md:text-[14px] lg:text-xl text-foreground leading-[150%]">{loc.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>


        <div className="border-t border-black/50 pt-[24px] md:pt-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-[24px] md:gap-4">
            <p className="text-[14px] md:text-xl font-extralight text-foreground text-center md:text-left">
              © 2026 MKYCOMM. All right reserved
            </p>
            <a href="#" className="text-[14px] md:text-xl font-extralight text-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>


      </div>

      {/* Rotated artboard image positioned per Figma (desktop only) */}
     

      {/* Mobile artboard (mobile only) - scaled/cropped per requested values */}
      <div style={{ position: 'absolute', top: -44, left: 124.92, transform: 'rotate(17.33deg)', opacity: 1 }} className="block lg:hidden">
        <Image src="/artboard.png" alt="artboard-mobile" width={163.99226489401676} height={102.49516365141183} />
      </div>

      {/* Decorative large MKYCOMM (desktop only - original large) */}
      <div style={{ position: 'absolute', top: 575 ,left:0,right:0}} className="pointer-events-none z-0 hidden lg:block mx-auto text-center">
        <h2 className="font-logo text-[232.2px] font-bold leading-[100%] text-foreground opacity-100 mx-auto" >         MKYCOMM
        </h2>
      </div>

       <div style={{ position: 'absolute', top: 575,   transform: 'rotate(0deg)', opacity: 1, width: 312, height: 20 }} className="pointer-events-none z-0 block lg:hidden mx-auto">
        <h2 className="mx-auto font-logo text-[20px] font-bold leading-[20px] text-foreground opacity-100" style={{ width: 312, height: 20 }}>
          MKYCOMM
        </h2>
      </div>
    </footer>
  );
};

export default Footer;
