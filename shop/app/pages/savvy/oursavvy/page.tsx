import ContactSection from "@/app/components/ContactSection";
import CTASection from "@/app/components/CTASection";
import MethodologySection from "@/app/components/MethdologySection";
import SavvySection from "@/app/components/SavvySection";
import TeamSection from "@/app/components/TeamsSection";



const methodologies = [
  {
    title: 'Scientifically Driven',
    description: 'Our pursuit of technical leadership is grounded in understanding business environments and human behavior.',
    image: '/8.jpeg', 
    dotColor: 'yellow',
  },
  {
    title: 'Strategy Based',
    description: 'Every action we take is a deliberate step forward in our clients’ journey towards achieving objectives.',
    image: '/7.jpeg', 
    dotColor: 'blue',
  },
  {
    title: 'Meticulous Execution',
    description: 'Our team delivers meticulously crafted solutions that exceed expectations with a commitment to excellence.',
    image: '/6.jpeg',
    dotColor: 'yellow',
  },
];
const SavvyPage=()=> {
    return (
        <>
         <SavvySection />
        <TeamSection />
<section className="section-padding py-20 px-6 md:px-20">
        <div className="container-mky mx-auto">
          <h2 className="text-3xl md:text-5xl font-medium text-white uppercase tracking-tighter mb-16">
            Our Methodology
          </h2>
          
          <div className="flex flex-col gap-6">
            {methodologies.map((m, index) => (
              <MethodologySection 
                key={index} 
                index={index} 
                title={m.title} 
                description={m.description} 
                image={m.image} 
                dotColor={m.dotColor} 
              />
            ))}
          </div>
        </div>
      </section>
              <CTASection />
        <ContactSection />
        </>
    );
};
export default SavvyPage;