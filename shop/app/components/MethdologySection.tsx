import Image from 'next/image';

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

const MethodologySection = () => {
  return (
    <section className="section-padding methodology-section">
      <div className="container-mky">
        <h2 className="text-3xl md:text-4xl font-medium text-foreground uppercase tracking-tighter mb-12">
          Our Methodology
        </h2>


        <div>
          {methodologies.map((method, index) => (
            <div key={index} className="methodology-card  sticky top-0  overflow-hidden my-2">
              <div className="method-card-text flex flex-col justify-between gap-4 flex-1 max-w-[504px] relative z-20 p-6 lg:p-0">
                <div className="flex items-center gap-3">
                  <span className={method.dotColor === 'yellow' ? 'accent-dot-yellow' : 'accent-dot-blue'} />
                  <h3 className="text-2xl md:text-3xl font-normal text-foreground">
                    {method.title}
                  </h3>
                </div>
                <p className="text-sm md:text-base text-muted-foreground max-w-[320px]">
                  {method.description}
                </p>
              </div>

              <div className="method-card-image absolute inset-0 lg:relative lg:inset-auto flex-1 min-h-[250px] lg:min-h-[400px] rounded-2xl overflow-hidden ">
                <Image
                  src={method.image}
                  alt={method.title}
                  fill
                  className="contrast-50 bg-black object-cover opacity-100 sm:opacity-100  md:opacity-100  lg:contrast-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;