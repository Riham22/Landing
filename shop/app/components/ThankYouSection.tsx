'use client';
import Image from 'next/image';
import React from 'react';
import Link from 'next/link';

const ThankYouSection = () => {
  const locations = [
    { name: 'Cairo', color: 'bg-[#FFE925]' },     
    { name: 'Riyadh', color: 'bg-[#000FFF]' },     
    { name: 'London', color: 'bg-[#FFE925]' },      
    { name: 'NewYork', color: 'bg-[#000FFF]' },     
  ];

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#141414] flex items-center justify-center">

      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(51.51% 146.05% at 100% 100%, #0000FF 0%, rgba(0, 0, 0, 0) 100%),
            radial-gradient(52.6% 101.31% at 0% 0%, #0000FF 0%, #000000 100%),
            #141414
          `
        }}
      />


     
     

      <div className="relative w-full max-w-[1440px] mx-auto px-4 py-12 flex flex-col items-center">

        <div className="mb-12">
          <Image 
            src="/Artboard.png" 
            alt="Artboard" 
            width={250} 
            height={240}
            className="object-contain"
          />
        </div>


        <div className="flex flex-col items-center gap-16 max-w-[896px] w-full mb-16">

          <div className="flex flex-col items-center gap-6 w-full">
            <h1 className="font-['Montserrat'] font-bold text-5xl md:text-6xl text-white text-center leading-[1.05]">
              Thank You!
            </h1>
            
            <p className="font-['Montserrat'] font-[500] text-[24px]  text-white  text-center leading-8 max-w-[896px]">
              We've received your message. Someone from the MKYComm team will get back to you shortly.
            </p>
          </div>


          <Link href="/" className="group">
            <button className="px-8 py-4 bg-[#000FFF] hover:bg-[#0000DD] text-white font-['Montserrat'] font-bold text-base rounded-full transition-all duration-300 transform active:scale-[0.98] shadow-lg shadow-[#000FFF]/20">
              Back to Home
            </button>
          </Link>
        </div>


        <div className="w-full max-w-[1200px] flex flex-col md:flex-row justify-between items-center gap-8 mt-auto">

          <div className="flex flex-wrap justify-center md:justify-start items-center gap-6">
            {locations.map((location) => (
              <div key={location.name} className="flex items-center gap-4">
                <div className={`w-[20.61px] h-5 rounded-full ${location.color} shadow-lg`} />
                <span className="font-['Montserrat'] font-medium text-base text-white">
                  {location.name}
                </span>
              </div>
            ))}
          </div>


          <div className="flex items-center gap-8">

            <div className="hidden md:flex items-center gap-3">
              <div className="w-[30.62px] h-[23.12px] relative">
                <div className="absolute inset-[16.66%] bg-white mask-icon-email" />
              </div>
              <span className="font-['Montserrat'] font-normal text-base text-white">
                info@mkycommunications.com
              </span>
            </div>

           
           
            <div className="flex items-center gap-6">

              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white hover:text-white/80 cursor-pointer transition-colors">
                <path d="M15.17 1.875H18.0275L11.905 8.75833L19.03 18.125H13.4717L9.0975 12.4442L4.125 18.125H1.26583L7.81 10.7625L1 1.875H6.69583L10.6483 7.0675L15.17 1.875ZM14.2033 16.475H15.73L5.90333 3.43833H4.26833L14.2033 16.475Z" fill="currentColor"/>
              </svg>


              <svg width="11" height="20" viewBox="0 0 11 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white hover:text-white/80 cursor-pointer transition-colors">
                <path d="M7 11.5H9.5L10.5 7.5H7V5.5C7 4.47 7 3.5 9 3.5H10.5V0.14C10.174 0.097 8.943 0 7.643 0C4.928 0 3 1.657 3 4.7V7.5H0V11.5H3V20H7V11.5Z" fill="currentColor"/>
              </svg>


              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white hover:text-white/80 cursor-pointer transition-colors">
                <path d="M18.519 18.5H15.181V13.384C15.181 12.068 15.157 10.366 13.342 10.366C11.502 10.366 11.22 11.794 11.22 13.269V18.5H7.882V7.25H11.086V8.794H11.133C11.614 7.891 12.785 6.938 14.538 6.938C18.177 6.938 18.52 9.383 18.52 12.551L18.519 18.5ZM3.94 5.982C2.86 5.982 1.994 5.114 1.994 4.037C1.994 2.96 2.86 2.092 3.94 2.092C5.017 2.092 5.885 2.96 5.885 4.037C5.885 5.114 5.017 5.982 3.94 5.982ZM5.605 18.5H2.272V7.25H5.605V18.5Z" fill="currentColor"/>
              </svg>
            </div>
          </div>
        </div>


        <div className="md:hidden flex items-center justify-center gap-3 mt-6">
          <div className="w-[30.62px] h-[23.12px] relative">
            <div className="absolute inset-[16.66%] bg-white mask-icon-email" />
          </div>
          <span className="font-['Montserrat'] font-normal text-sm text-white">
            info@mkycommunications.com
          </span>
        </div>
      </div>


      <style jsx>{`
        .mask-icon-email {
          mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z'/%3E%3C/svg%3E") no-repeat center;
          -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.2 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z'/%3E%3C/svg%3E") no-repeat center;
        }
        .rotate-135 {
          transform: rotate(135deg);
        }
        .rotate-45 {
          transform: rotate(45deg);
        }
      `}</style>
    </section>
  );
};

export default ThankYouSection;