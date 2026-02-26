import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import React from "react";

type ProjectItem = {
  id: string | number;
  title: string;
  client: string;
  year: string;
  location: string;
  imageUrl: string;
  category?: string;
};

interface ExploreProjectsProps {
  title?: string;
  projects?: ProjectItem[];
  showArrows?: boolean;
  className?: string;
  onPrevClick?: () => void;
  onNextClick?: () => void;
}

const defaultProjects: ProjectItem[] = [
  {
    id: 1,
    title: "FATHY MAHMOUD",
    client: "FINE EGYPTIAN PORCELAIN",
    year: "2025",
    location: "Egypt",
    imageUrl: "/explore/1.png",
  },
  {
    id: 2,
    title: "Fatty Mahmoud",
    client: "",
    year: "2025",
    location: "Saudi Arabia",
    imageUrl: "/explore/2.png",
  },
  {
    id: 3,
    title: "microcare",
    client: "Microcare",
    year: "2025",
    location: "Amman",
    imageUrl: "/explore/3.png",
  },
  {
    id: 4,
    title: "Musa & Pal",
    client: "",
    year: "2025",
    location: "",
    imageUrl: "/explore/1.png",
  },
  {
    id: 5,
    title: "Naturals",
    client: "",
    year: "2024",
    location: "India",
    imageUrl: "/explore/1.png",
  },
  {
    id: 6,
    title: "O2",
    client: "",
    year: "2024",
    location: "India",
    imageUrl: "/explore/1.png",
  },
];

const ExploreProjects: React.FC<ExploreProjectsProps> = ({
  title = "Explore our projects",
  projects = defaultProjects,
  showArrows = true,
  className = "",
  onPrevClick,
  onNextClick,
}) => {
  const scrollContainer = React.useRef<HTMLDivElement>(null);

  const handlePrevClick = () => {
    if (onPrevClick) {
      onPrevClick();
    } else if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const handleNextClick = () => {
    if (onNextClick) {
      onNextClick();
    } else if (scrollContainer.current) {
      scrollContainer.current.scrollBy({ left: 400, behavior: "smooth" });
    }
  };

  return (
    <section className={`section-padding w-full bg-black ${className}`}>
      <div className="max-w-[1200px] mx-auto flex flex-col items-start gap-14 px-4 md:px-6 lg:px-0">
        <div className="   pb-6   ">
          <h2 className="font-['Montserrat'] text-2xl md:text-3xl lg:text-[36px] font-bold text-white leading-[105%]">
            {title}
          </h2>
        </div>

        <div className="w-full flex flex-col items-end gap-14">
          <div className="w-full overflow-hidden">
            <div
              ref={scrollContainer}
              className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="flex-shrink-0 w-[280px] md:w-[340px] lg:w-[384px]"
                >
                  <div className="flex flex-col gap-4">
                    <div className="w-full h-[200px] md:h-[250px] lg:h-[288px] bg-[#EEE2D7] rounded-2xl overflow-hidden">
                      {project.imageUrl && (
                        <Image
                          src={project.imageUrl}
                          alt={project.title}
                          width={484}
                          height={420}
                          className="w-full h-full object-cover "
                        />
                      )}
                    </div>

                    <div className="flex flex-col gap-1">
                      <div className="flex flex-row items-center gap-2">
                        <span className="font-['Montserrat'] text-sm md:text-base text-[#797979] leading-[105%]">
                          {project.year}
                        </span>

                        <span className="w-1.5 h-1.5 rounded-full bg-[#797979]" />

                        <span className="font-['Montserrat'] text-sm md:text-base text-[#797979] leading-[105%]">
                          {project.location}
                        </span>
                      </div>

                      <h3 className="font-['Montserrat'] text-base md:text-lg lg:text-[20px] font-medium text-white leading-[105%]">
                        {project.title}
                      </h3>

                      {project.client && (
                        <p className="font-['Montserrat'] text-sm text-gray-400">
                          {project.client}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {showArrows && (
        <div className="  flex flex-row justify-center items-center gap-9 pr-0  ">
          <button
            onClick={handlePrevClick}
            className="w-6 h-6 flex flex-col items-start justify-center cursor-pointer group"
            aria-label="Previous projects"
          >
            <ArrowLeft />
          </button>

          <button
            onClick={handleNextClick}
            className="w-6 h-6 flex flex-col justify-center items-center cursor-pointer group"
            aria-label="Next projects"
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </section>
  );
};

export default ExploreProjects;
