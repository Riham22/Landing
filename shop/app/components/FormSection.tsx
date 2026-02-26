'use client';
import Image from 'next/image';
import React from 'react';
import EyeArt from './EyeArt';
interface backImg{
    img:string;
}
const FormSection = ({img}:backImg) => {
  const cities = [
    { name: 'Cairo', color: 'bg-primary' },    
    { name: 'Riyadh', color: 'bg-secondary' },  
    { name: 'London', color: 'bg-primary' },
    { name: 'New York', color: 'bg-secondary' },
  ];
 const sectionStyle = {
    backgroundImage: `url(${img})`
  };
  return (
    <section className="  bg-[#0d0d0d] bg-gradient-to-br from-secondary/20 to-transparent p-[72px] bg-black flex justify-center">

      <div className="w-full p-10   gap-[56px]  rounded-3xl overflow-hidden flex flex-col lg:flex-row border border-white/10  bg-black">
        <div style={sectionStyle} className="lg:w-2/5 p-10 md:p-14  relative overflow-hidden flex flex-col justify-between min-h-[500px] rounded-xl">
           <div className="absolute inset-0 ">
    <Image 
      src={img}
      alt="Background"
      fill
      className="object-cover"
    />
     <div className="absolute inset-0 bg-black/50" />
  </div>
          <div className="relative">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-8">
              We'd love to hear from you.
            </h2>
            
            <div className="flex items-center gap-3 mb-10">
              <div className="w-5 h-5 bg-white rounded-full flex-shrink-0" />
              <p className="text-white text-lg font-medium">info@mkycommunications.com</p>
            </div>

            <div className="space-y-6">
              {cities.map((city) => (
                <div key={city.name} className="flex items-center gap-4">
                  <div className={`w-4 h-4 rounded-full ${city.color}`} />
                  <span className="text-white text-lg">{city.name}</span>
                </div>
              ))}
            </div>
          </div>


          <div className="relative  pt-12 flex gap-6 text-white/60 text-sm">
            <Image src='/i.svg' alt={''} width={20} height={20} />
            <Image src='/f.svg' alt={''}  width={12} height={15}/>
            <Image src='/ln.svg' alt={''} width={20} height={20}/>
          </div>
<div className="absolute -right-20 bottom-0"><EyeArt/>
</div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-secondary/30 rounded-full blur-3xl" />
        </div>


        <div className="lg:w-3/5  ">
          <div className="mb-10">
            <h3 className="text-3xl font-medium text-white mb-2">Let's connect</h3>
            <p className="text-muted-foreground text-lg">
              Reach out and let the magic of collaboration illuminate our skies.
            </p>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="First Name" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:border-secondary outline-none transition-all"
              />
              <input 
                type="text" 
                placeholder="Last Name" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:border-secondary outline-none transition-all"
              />
            </div>

            {['Country', 'Phone', 'Work email', 'Title', 'Company'].map((field) => (
              <input 
                key={field}
                type="text" 
                placeholder={field} 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:border-secondary outline-none transition-all"
              />
            ))}

            <textarea 
              placeholder="Project brief" 
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:border-secondary outline-none transition-all resize-none"
            />

            <button 
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/80 text-white font-medium py-4 rounded-lg transition-all active:scale-[0.98] mt-4"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FormSection;