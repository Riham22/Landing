import Image from "next/image";

interface CardData {
  title: string;
  description: string;
  image: string;
  dotColor: string;
  index: number;
}

const MethodologySection = ({
  title,
  description,
  image,
  dotColor,
  index,
}: CardData) => {
  const activeDotClass =
    dotColor === "yellow" ? "accent-dot-yellow" : "accent-dot-blue";
  return (
    <div className="section-padding methodology-card  sticky top-0  overflow-hidden my-2">
      <div className="method-card-text flex flex-col justify-between gap-4 flex-1    relative z-20 p-6 lg:p-0">
        <div className="flex items-center gap-3">
          <span
            className={`w-4 h-4 rounded-full flex-shrink-0 ${activeDotClass}`}
          />{" "}
          <h3 className="text-2xl md:text-3xl font-normal text-foreground">
            {title}
          </h3>
        </div>
        <p className="text-sm md:text-base text-muted-foreground max-w-[320px]">
          {description}
        </p>
      </div>

      <div className="method-card-image absolute inset-0 lg:relative lg:inset-auto flex-1 min-h-[250px] lg:min-h-[400px] rounded-2xl overflow-hidden ">
        <Image
          src={image}
          alt={title}
          fill
          className="contrast-50 bg-black object-cover opacity-100 sm:opacity-100  md:opacity-100  lg:contrast-100"
        />
      </div>
    </div>
  );
};

export default MethodologySection;
