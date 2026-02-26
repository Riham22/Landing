"use client";
import Image from "next/image";
import React from "react";
import EyeArt from "./EyeArt";
import Link from "next/link";
import ThankYouSection from "./ThankYouSection";

const FormSectionPlain = () => {
  const cities = [
    { name: "Cairo", color: "bg-primary" },
    { name: "Riyadh", color: "bg-secondary" },
    { name: "London", color: "bg-primary" },
    { name: "New York", color: "bg-secondary" },
  ];

  return (
    <section className="section-padding  bg-[#0d0d0d] bg-gradient-to-br from-secondary/20 to-transparent py-[72px] bg-black flex justify-center">
      <div className="w-full p-10   gap-[56px]  rounded-3xl overflow-hidden flex flex-col lg:flex-row border border-white/10  bg-black">
        <div className="lg:w-2/5 p-10 md:p-14 relative overflow-hidden flex flex-col justify-between min-h-[600px] rounded-3xl bg-black">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-[-10%] left-[-10%] w-[80%] h-[70%] opacity-90"
              style={{
                background:
                  "radial-gradient(circle at 0% 0%, #000FFF 0%, transparent 70%)",
              }}
            />

            <div
              className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[70%] opacity-80"
              style={{
                background:
                  "radial-gradient(circle at 100% 100%, #000FFF 0%, transparent 70%)",
              }}
            />
          </div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.1] mb-12 font-['Montserrat']">
              We'd love to hear from you.
            </h2>

            <div className="flex items-center gap-3 mb-10 group">
              <div className="w-5 h-5 flex items-center justify-center">
                <Image
                  src="/mail-icon.svg"
                  alt="mail"
                  width={20}
                  height={20}
                  className="invert"
                />
              </div>
              <p className="text-white/90 text-lg font-light">
                info@mkycommunications.com
              </p>
            </div>

            <div className="space-y-6">
              {[
                { name: "Cairo", color: "bg-[#FFE70B]" },
                { name: "Riyadh", color: "bg-[#000FFF]" },
                { name: "London", color: "bg-[#FFE70B]" },
                { name: "New York", color: "bg-[#000FFF]" },
              ].map((city) => (
                <div key={city.name} className="flex items-center gap-4">
                  <div
                    className={`w-[14px] h-[14px] rounded-full ${city.color}`}
                  />
                  <span className="text-white text-xl font-light">
                    {city.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="flex gap-6 items-center mb-4">
              <Image
                src="/f.svg"
                alt={"facebook"}
                width={10}
                height={18}
                className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
              />
              <Image
                src="/i.svg"
                alt={"instagram"}
                width={20}
                height={20}
                className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
              />
              <Image
                src="/ln.svg"
                alt={"linkedin"}
                width={20}
                height={20}
                className="opacity-80 hover:opacity-100 cursor-pointer transition-opacity"
              />
            </div>

            <div className="absolute -right-12 -bottom-6 w-56 lg:w-64">
              <EyeArt />
            </div>
          </div>
        </div>

        <div className="lg:w-3/5  ">
          <div className="mb-10">
            <h3 className="text-3xl font-medium text-white mb-2">
              Let's connect
            </h3>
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

            {["Country", "Phone", "Work email", "Title", "Company"].map(
              (field) => (
                <input
                  key={field}
                  type="text"
                  placeholder={field}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:border-secondary outline-none transition-all"
                />
              ),
            )}

            <textarea
              placeholder="Project brief"
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:border-secondary outline-none transition-all resize-none"
            />
            <Link href="thankyou">
            <button
            
              type="submit"
              className="w-full bg-secondary hover:bg-secondary/80 text-white font-medium py-4 rounded-lg transition-all active:scale-[0.98] mt-4"
            >
              Submit
            </button>
            </Link>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FormSectionPlain;
