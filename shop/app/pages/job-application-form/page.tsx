'use client';
import React, { useState } from "react";
import { X, Paperclip, ChevronDown, Calendar } from "lucide-react";

// --- Interfaces for TypeScript ---
interface FormInputProps {
  placeholder: string;
  type?: string;
  icon?: React.ReactNode; // This allows the Lucide icons to be passed
}

interface FormSelectProps {
  label: string;
}

interface RadioQuestionProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
}

const JobApplicationForm = () => {
  const [bachelorDegree, setBachelorDegree] = useState("yes");
  const [relatedIndustry, setRelatedIndustry] = useState("yes");
  const [availableOnsite, setAvailableOnsite] = useState("yes");

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center py-[72px] font-['Montserrat',sans-serif] relative overflow-x-hidden"
      style={{
        background: `
          radial-gradient(51.51% 146.05% at 100% 100%, #0000FF 0%, rgba(0, 0, 0, 0) 100%),
          radial-gradient(52.6% 101.31% at 0% 0%, #0000FF 0%, #000000 100%)
        `,
        backgroundColor: "#000000"
      }}
    >
      <div className="w-full max-w-[1440px] flex justify-end px-[56px] mb-[-15px] z-10">
        <button className="text-white hover:opacity-70 transition-opacity relative group">
          <div className="w-[36px] h-[36px] flex items-center justify-center">
             <X size={32} strokeWidth={3} />
          </div>
        </button>
      </div>

      <div className="w-full max-w-[1200px] flex flex-col items-center gap-[56px]">
        <div className="flex items-center justify-center gap-[20px] h-[50px]">
          <div className="w-[33px] h-[32px] rounded-full bg-[#000FFF]" />
          <h1 className="text-white text-[48px] font-bold leading-[105%] text-center">
            Job application form
          </h1>
        </div>

        <div className="w-full bg-[#0D0D0D] rounded-[16px] p-[32px] border border-white/5 shadow-2xl">
          <div className="border-b border-[#696666] pb-[16px] mb-[41px]">
            <h2 className="text-white text-[32px] font-medium leading-[105%] mb-[12px]">
              Full-Stack Developers
            </h2>
            <div className="flex items-center gap-[16px] text-[#797979] text-[16px]">
              <span>Full-time</span>
              <div className="w-[6px] h-[6px] rounded-full bg-[#797979]" />
              <span>On-site</span>
              <div className="w-[6px] h-[6px] rounded-full bg-[#797979]" />
              <span>3+ Experience</span>
              <div className="w-[6px] h-[6px] rounded-full bg-[#797979]" />
              <span>Sheikh Zaid, Egypt</span>
            </div>
            <p className="text-[#797979] text-[16px] mt-[12px]">3 days ago</p>
          </div>

          <div className="flex flex-col gap-[32px]">
            <h3 className="text-white text-[32px] font-medium leading-[105%]">Apply here</h3>
            
            <form className="flex flex-col gap-[14px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                <FormInput placeholder="First Name" />
                <FormInput placeholder="Last Name" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                <FormInput placeholder="Phone" />
                <FormInput placeholder="Email" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                <FormSelect label="Nationality" />
                <FormSelect label="Current location" />
              </div>

              <FormSelect label="English level" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-[14px]">
                <FormInput placeholder="Birth Date" icon={<Calendar size={18} className="text-[#A3A3A3]" />} />
                <FormInput placeholder="Years of experience" type="number" />
              </div>

              <div className="relative group">
                <input type="file" id="resume-upload" className="hidden" />
                <label 
                  htmlFor="resume-upload"
                  className="flex items-center justify-between w-full h-[47px] px-[14px] bg-white/[0.05] border border-white/[0.2] rounded-[5px] cursor-pointer hover:border-white/40 transition-all"
                >
                  <span className="text-white/60 text-[16px]">Upload your resume</span>
                  <Paperclip size={18} className="text-[#A3A3A3]" />
                </label>
              </div>

              <div className="mt-4 space-y-[32px]">
                <RadioQuestion
                  label="Do you have a bachelor's degree ?"
                  value={bachelorDegree}
                  onChange={setBachelorDegree}
                />
                <RadioQuestion
                  label="Do you have a background in the same or a related industry ?"
                  value={relatedIndustry}
                  onChange={setRelatedIndustry}
                />
                <RadioQuestion
                  label="Are you available to work On-site ?"
                  value={availableOnsite}
                  onChange={setAvailableOnsite}
                />
              </div>

              <button type="submit" className="w-full bg-[#000FFF] hover:bg-blue-700 text-white font-bold py-4 rounded-[8px] mt-8 text-[18px] transition-colors">
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Child Components with Types ---

const FormInput = ({ placeholder, type = "text", icon = null }: FormInputProps) => (
  <div className="relative flex items-center w-full">
    <input
      type={type}
      placeholder={placeholder}
      className="w-full h-[44px] bg-white/[0.05] border border-white/[0.2] rounded-[5px] px-[14px] text-white text-[16px] placeholder:text-white/60 outline-none focus:border-white/40 transition-all"
    />
    {icon && <div className="absolute right-[14px]">{icon}</div>}
  </div>
);

const FormSelect = ({ label }: FormSelectProps) => (
  <div className="relative flex items-center w-full">
    <select 
      defaultValue=""
      className="w-full h-[44px] bg-white/[0.05] border border-white/[0.2] rounded-[5px] px-[14px] text-white/60 text-[16px] appearance-none outline-none cursor-pointer focus:border-white/40 transition-all"
    >
      <option value="" disabled>{label}</option>
      <option value="val1">Option 1</option>
    </select>
    <div className="absolute right-[14px] pointer-events-none">
       <ChevronDown size={18} className="text-[#9D9D9D]" />
    </div>
  </div>
);

const RadioQuestion = ({ label, value, onChange }: RadioQuestionProps) => (
  <div className="flex flex-col gap-[12px]">
    <p className="text-white/60 text-[20px] font-medium">{label}</p>
    <div className="grid grid-cols-2 gap-[14px]">
      {['yes', 'no'].map((option) => (
        <label 
          key={option}
          className="flex items-center gap-[10px] h-[47px] px-[14px] bg-white/[0.05] border border-white/[0.2] rounded-[5px] cursor-pointer"
        >
          <input 
            type="radio" 
            className="hidden" 
            checked={value === option} 
            onChange={() => onChange(option)} 
          />
          <div className={`w-[23px] h-[23px] rounded-full border flex items-center justify-center transition-all ${value === option ? 'border-[#000FFF]' : 'border-[#9D9D9D]'}`}>
            {value === option && <div className="w-[17px] h-[17px] rounded-full bg-[#000FFF]" />}
          </div>
          <span className="text-white/60 text-[16px] capitalize">{option}</span>
        </label>
      ))}
    </div>
  </div>
);

export default JobApplicationForm;