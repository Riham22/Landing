"use client";
import Image from 'next/image';
import { useEffect, useState } from 'react';

const images = ['/array/1.jpg', '/array/2.jpg', '/array/3.jpg', '/array/4.jpg','/array/5.jpg', '/array/6.jpg' ];

const CTASection = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % images.length), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="section-padding py-20">
      <div className="container-mky">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center leading-[130%] max-w-[985px] mx-auto">
          Ready to sharpen how you think about{' '}
          <span className="inline-block align-middle mx-2">
            <Image 
              src={images[idx]}
              width={200}
              height={200}
              alt="Marketing visual" 
              className="w-24 md:w-32 h-12 md:h-16 object-cover rounded inline-block"
            />
          </span>{' '}
          marketing?
        </h2>
      </div>
    </section>
  );
};

export default CTASection;
