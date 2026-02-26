import React from 'react';

const NarrativeControlSection = () => {
  return (
    <section className="section-padding w-full bg-black py-16 md:py-20 lg:py-24 relative overflow-hidden">
      
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-0 relative z-10">
        <div className="flex flex-col items-start gap-14">
          
          <h2 className="font-['Montserrat'] text-2xl md:text-3xl lg:text-[36px] font-medium text-white leading-[105%]">
            Controlling the Narrative
          </h2>

          <p className="font-['Montserrat'] text-base md:text-lg lg:text-[20px] font-normal text-[#797979] leading-[150%]">
            For decades, brand reputation was a fickle beast, a tapestry woven from whispers and word-of-mouth, 
            largely beyond a company's direct control. People "moved the words around," shaping a brand's image 
            through their experiences and interactions. However, the digital age has ushered in a new era of narrative control. 
            At MKYCOMM, we empower brands to not just manage their narrative, but to craft it with intention and purpose. 
            We go beyond simply aligning brand messaging with a pre-existing narrative. Our approach is holistic, 
            encompassing a deep understanding of your target audience's culture and values. This allows us to craft 
            stories that resonate, stories that seamlessly integrate with your broader communications strategy. 
            We don't just tell your brand's story, we become active participants in shaping industry trends.
          </p>

          <div className="w-full flex flex-col items-start gap-8">
            <div className="flex items-center gap-3">
              <h3 className="font-['Montserrat'] text-xl md:text-2xl lg:text-[24px] font-medium text-white leading-[105%]">
                The result?
              </h3>
            </div>

            <div className="w-full pl-4 lg:pl-6 ">
              <p className="font-['Montserrat'] text-base md:text-lg lg:text-[20px] font-normal text-[#797979] leading-[150%]">
                Clients who are not just seen, but seen as they should be seen. We become your partners in 
                cultivating a brand image that not only reflects your core values but also resonates deeply 
             with your target audience, driving loyalty and propelling your business towards long-term success.
              </p>
            </div>
          </div>

           <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FFE70B]/20 to-transparent" />
          
        </div> 
      </div>  
    </section>
  );
};

export default NarrativeControlSection;