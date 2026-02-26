'use client';

import React, { useState } from 'react';

// Define the type for a scenario item with more options
type ScenarioItem = {
  id: string | number;
  name: string;
  dotColor: 'yellow' | 'blue';
  description?: string;
  icon?: React.ReactNode;
};

interface ScenariosSectionProps {
  title?: string;
  scenarios?: ScenarioItem[];
  layout?: 'row' | 'grid';
  cardStyle?: 'simple' | 'detailed';
  showDescriptions?: boolean;
  className?: string;
  onScenarioSelect?: (scenario: ScenarioItem) => void;
  defaultSelectedId?: string | number;
}

// Default scenarios data
const defaultScenarios: ScenarioItem[] = [
  { id: 1, name: 'Branding', dotColor: 'yellow' },
  { id: 2, name: 'Rebranding', dotColor: 'blue' },
  { id: 3, name: 'Uplifting', dotColor: 'yellow' },
];

const ScenariosSection: React.FC<ScenariosSectionProps> = ({
  title = 'Scenarios',
  scenarios = defaultScenarios,
  layout = 'row',
  cardStyle = 'simple',
  showDescriptions = false,
  className = '',
  onScenarioSelect,
  defaultSelectedId,
}) => {
  
  const [selectedId, setSelectedId] = useState<string | number | null>(defaultSelectedId || null);

  const handleScenarioClick = (scenario: ScenarioItem) => {
    setSelectedId(scenario.id);
    onScenarioSelect?.(scenario);
  };

  // Layout classes
  const layoutClasses = {
    row: 'flex-col md:flex-row items-center justify-center',
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4',
  };

  // Card style classes
  const cardStyleClasses = {
    simple: {
      container: 'h-[60px]',
      padding: 'p-4',
      textSize: 'text-xl md:text-2xl lg:text-[24px]',
    },
    detailed: {
      container: 'h-auto min-h-[120px]',
      padding: 'p-6',
      textSize: 'text-xl md:text-2xl',
    },
  };

  const currentStyle = cardStyleClasses[cardStyle];

  return (
    <section className={`section-padding w-full bg-black py-12 lg:py-[48px] ${className}`}>
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-14 px-4 md:px-6 lg:px-0">
        
         <div className="flex w-full max-w-[1200px] px-0  ">
          <h2 className="font-['Montserrat'] text-2xl md:text-3xl lg:text-[36px] font-bold text-white leading-[105%]">
            {title}
          </h2>
        </div>

         <div className={` w-full max-w-[1200px] flex ${layoutClasses[layout]} gap-4 lg:gap-6 px-4 lg:px-0`}>
          
          {scenarios.map((scenario) => {
            const isSelected = selectedId === scenario.id;
            
            return (
              <div
                key={scenario.id}
                onClick={() => handleScenarioClick(scenario)}
                className={`

                  ${layout === 'row' ? 'flex-1 min-w-[280px] md:min-w-0' : 'w-full'}
                  ${currentStyle.container}
                  bg-[#181818] rounded-2xl 
                  flex flex-col 
                  ${currentStyle.padding}
                  transition-all duration-300
                  cursor-pointer
                  ${isSelected ? 'ring-2 ring-[#FFE70B] bg-[#222222]' : 'hover:bg-[#222222]'}
                `}
              >
                {/* Dot and title row */}
                <div className="flex flex-row items-center gap-2">
                  {/* Dot with flip effect */}
                  <div className="w-6 h-6 lg:w-7 lg:h-7 transform scale-y-[-1]">
                    <div
                      className={`w-full h-full rounded-full ${
                        scenario.dotColor === 'yellow' ? 'bg-[#FFE70B]' : 'bg-[#000FFF]'
                      }`}
                    />
                  </div>

                   <span className={`font-['Montserrat'] font-normal text-white leading-[105%] ${currentStyle.textSize}`}>
                    {scenario.name}
                  </span>
                </div>

                 {cardStyle === 'detailed' && showDescriptions && scenario.description && (
                  <p className="font-['Montserrat'] text-sm text-gray-400 mt-3">
                    {scenario.description}
                  </p>
                )}

                 {cardStyle === 'detailed' && scenario.icon && (
                  <div className="mt-3">
                    {scenario.icon}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ScenariosSection;