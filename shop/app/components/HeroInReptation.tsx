import Image from "next/image";

const HeroInReputation=()=>{
return (
    <>
    <section className="section-padding w-full text-center mx-auto">
<div className=" rounded-[16px] object-cover  w-full overflow-hidden">
    <Image src='/reputation/hero.png' alt={""} width={600} height={1200} className="h-[600px]  w-full"/>
</div>

    </section>
    </>
);
}
export default HeroInReputation;