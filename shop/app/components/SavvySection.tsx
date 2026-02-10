'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const services = [
  {
    title: 'Branding Development & Management',
    description: 'We are the gurus of powerful brands! Your brand is an experience and our branding services go beyond aesthetics.',
    image: '/5.jpeg',
  },
  {
    title: 'Integrated Marketing Communications Management',
    description: 'We are the leaders of communication! Your brand\'s success relies on an integrated communication strategy. We deliver full-scope plans, merging digital media, traditional advertising, and public relations to effectively tell your story and reach your target audience.',
    image: '/3.jpeg',
  },
  {
    title: 'Reputation & Public Opinion Management',
    description: 'We are the gurus of powerful brands! Your brand is an experience, not just aesthetics. We develop a brand identity that reflects your values, delivering the best experience for your audience. We craft your story, ensuring successful impact from initial development onward.',
    image: '/2.jpeg',
  },
  {
    title: 'Web Design & Development',
    description: 'We are the architects of the site! We build custom-coded websites that load fast, feel seamless, and move your brand forward. Designed with purpose, our sites are user-friendly, brand-aligned, and optimized for performance. Secure, scalable, and built to drive results.',
    image: '/4.jpeg',
  },
];

const SavvySection = () => {
  const router = useRouter();

  return (
    <section className="section-padding w-full py-[32px] md:py-[48px] lg:py-[56px] px-[24px] md:px-[32px] lg:px-[120px]">
      <div className="w-full   mx-auto">
        {/* Header Section */}
        <div className="flex items-center gap-[12px]  ">
          <div className="w-[24px] md:w-[28px] lg:w-[33px] h-[24px] md:h-[28px] lg:h-[32px] rounded-full bg-primary shrink-0" />
          <h2 className="text-[24px] md:text-[32px] lg:text-[36px] font-bold leading-[105%] text-foreground">
            Our Savvy
          </h2>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-0  my-2">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-row cursor-pointer w-full flex flex-col lg:flex-row gap-6 lg:gap-[32px] py-6 lg:py-[24px]     border-b border-muted-foreground/50"
            >
              {/* Content Section */}
              <div className="flex-1 max-w-full lg:max-w-[530px] flex flex-col justify-start align-start gap-2 order-last lg:order-first">
                <h3 className="text-[18px] md:text-[22px] lg:text-[24px] font-medium leading-[105%] text-foreground">
                  {service.title}
                </h3>
                <p className="text-[12px] md:text-[14px] lg:text-[12px] text-muted-foreground leading-[150%] py-[8px]">
                  {service.description}
                </p>
              </div>

              {/* Image Section */}
              <div className="w-full lg:max-w-1/2 flex-1 order-first lg:order-last">
                <div className="relative w-full h-full rounded-[12px] overflow-hidden min-h-[150px]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    loading="eager"
                    priority
                    className="object-cover border-radius-12"
                    sizes="(max-width: 770px) 100vw, 63px"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SavvySection;