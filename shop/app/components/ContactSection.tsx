// import methodology1 from '@/assets/1.jpeg';

const ContactSection = () => {
  return (
    <section 
      id="contact" 
      className="relative py-32 md:py-48 text-center overflow-hidden"
    >

      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(/1.jpg)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/30 to-black/50" />
      
        <div className="talk flex items-center justify-center relative container-mky"> 
  <div className="dot hidden w-12 h-12 mx-3 bg-white rounded-full d-inline-block text-foreground"></div>
  <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[170%]">
    Let's Talk
  </h2>
</div>
    </section>
  );
};

export default ContactSection;
