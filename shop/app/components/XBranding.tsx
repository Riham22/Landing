import X from "@/app/components/X";

const XBranding = () => {
  return (
    <>
      <section className=" text-center ">
        <div className="section-padding max-w-[1200px] mx-auto flex items-start my-6">
                   <h1 className="font-bold text-3xl flex ">Numbers That Speak Our Client's Success</h1>

        </div>
<div className="grid    mx-auto lg:grid-cols-4  grid-cols-2 justify-evenly">
          <span className="lg:col-span-1  col-span-2 ">
            <X num={2} text="Market Share Increase" />
          </span>

          <span className=" lg:col-span-1  col-span-1 ">
            <X num={5} text="Market Share Increase" />
          </span>
          <span className="lg:col-span-1  col-span-1 ">
            <X num={3} text="Market Share Increase" />
          </span>
          <span className="lg:col-span-1  col-span-2 ">
            <X num={3} text="Market Share Increase" />
          </span>
        </div>
        <div className="grid lg:grid-cols-3  grid-cols-2 lg:px-40">
          <span className=" lg:col-span-1  col-span-1 ">
            <X num={3} text="Market Share Increase" />
          </span>
          <span className="lg:col-span-1   col-span-1 ">
            <X num={5} text="Market Share Increase" />
          </span>
          <span className="lg:col-span-1  col-span-2    ">
            <X num={3} text="Market Share Increase" />
          </span>
        </div>
      </section>
    </>
  );
};
export default XBranding;
