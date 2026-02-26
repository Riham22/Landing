

const JoinOurTeam = () => {
  return (
    
    <section className="section-padding mx-auto w-full  flex flex-col  gap-6">
      

      <div className="flex flex-row justify-start items-center gap-3">
        <div className="w-4 h-4 bg-[#FFE70B] rounded-full " />
        <h2 className="text-white text-3xl md:text-4xl font-bold font-['Montserrat']">
          Join our team
        </h2>
      </div>


      <div className="relative  w-full max-w-[800px] min-h-[300px] rounded-[40px] p-8 md:p-14 overflow-hidden flex flex-col justify-between group mx-auto">
        

        <div className="absolute inset-0 bg-[#0A0A0A]" />
        <div className="absolute inset-0 opacity-100">

            <div className="absolute top-0 left-[-10%] w-[70%] h-full bg-[radial-gradient(circle_at_0%_50%,_#000FFF_0%,_transparent_70%)]" />

            <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-full bg-[radial-gradient(circle_at_100%_100%,_#000FFF_0%,_transparent_70%)]" />
        </div>


        <div className="relative z-10 max-w-[550px]">
          <p className="text-white text-2xl md:text-3xl lg:text-4xl leading-tight font-light font-['Montserrat']">
            Join MKYCOMM. team and enjoy a vibrant, collaborative workspace
          </p>
        </div>


        <div className="relative z-10 flex justify-center mt-8">
          <button className="bg-[#000FFF] hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-full transition-all active:scale-[0.98] shadow-lg text-lg md:text-xl">
            Explore Open Jobs
          </button>
        </div>

      </div>
    </section>
  );
};

export default JoinOurTeam;