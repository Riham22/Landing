import JobsCard from "@/app/components/JobsCard";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";

const ExploreJobs = () => {
  return (
    <>
      <section className="section-padding">
        <div className=" flex flex-col  gap-10  my-3 align-middle ">
          <h1 className="font-[700] text-[36px] leading-[105%] flex justify-start align-middle my-2">
            <span className="bg-[#FFE70B] inline-block rounded-full w-8 h-8 mx-2 my-auto"></span>
            Open Jobs
          </h1>
          <p className="lg:max-w-1/2 max-w-3/4 text-[20px] my-3 ">
            Explore our open roles and find your place in an agency where
            strategy meets cultural fluency.
          </p>
        </div>
        <div className=" my-3 flex flex-row items-middle gap-3 w-full">
          <div className=" bg-[#333333] bg-opacity-[69%] rounded-full w-full flex flex-row justify-between items-center px-10 py-5">
            <input
              type="text"
              placeholder="Search"
              className="focus:outline-none focus:border-none text-white bg-transparent  "
            ></input>
            <div className="flex flex-row gap-3 ">
              <Search  className="" />
            <SlidersHorizontal className="lg:hidden mx-2"/>
            </div>
            
          </div>
<div className="flex flex-row justify-between items-middle text-white rounded-full px-[24px] py-[12px] bg-[#333333] bg-opacity-[69%]">
  <button  className="lg:block hidden text-start min-w-30">
           Filter 
          </button>
           <ChevronDown className="self-center "/>

</div>
          
        </div>
        <JobsCard />
        <JobsCard />
        <JobsCard />
        <JobsCard />
        <JobsCard />
        <JobsCard />
        <JobsCard />
        <div className="my-20">
          <div className="text-center flex flex-col gap-5">
            <h1 className="font-[700] text-[36px] leading-[105%] flex justify-center align-middle my-3">
              <span className="bg-[#000fff] inline-block rounded-[50%] w-8 h-8 mx-2"></span>
              Let’s connect for the future
            </h1>
            <p className="font-[400] text-[20px] line-height-[150%] self-stretch order-1">
              If you’re passionate about what we do at MKYCOMM but don’t see an
              open role today, we’d still love to hear from you. Email us at
              hr@mkycommunications.com to stay on our radar for future
              opportunities.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ExploreJobs;
