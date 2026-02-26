const JobsCard = () => {
  return (
    <>
      <div className="card flex flex-col   justify-items-between items-middle p-10 rounded-2xl my-3 bg-[#333333] bg-opacity-[69%] border-white border-[1px]">
        <div className="flex flex-col justify-items-around align-start lg:col-span-4 " >
          <h1 className="font-[700] text-[36px] mb-2">Full-Stack Developer</h1>
          <div className="flex  items-center gap-2 my-3">
            <div className="bg-white inline-block rounded-full w-2 h-2  "/>
            <span>Full-time</span>
            <div className="bg-white inline-block rounded-full w-2 h-2  "/>

            <span>On-site</span>
            <div className="bg-white inline-block rounded-full w-2 h-2  "/>
            <span>3+ Experience</span>
          </div>
          <div className="flex flex-col lg:flex-row jusify-items-between  gap-10">
             <p className="font-[400] text-[20px] line-height-[150%] line-clamp-3  ">
            We're looking for a talented Full-Stack Developers to join our
            growing team. You'll work closely with product managers, engineers,
            and other designers to create beautiful, intuitive user experiences
            that delight our customers. In this role, you'll have the
            opportunity to shape the future of our product and make a
            significant impact on millions of users worldwide.
          </p>
          <div className="self-end">
            <button className="bg-[#000fff] rounded-full  py-[16px] px-[32px] text-white text-[20px] text-center text-nowrap font-[600]     ">
          Apply Now
        </button>
          </div>
          
          </div>
         
        </div>
       
        
      </div>
    </>
  );
};
export default JobsCard;
