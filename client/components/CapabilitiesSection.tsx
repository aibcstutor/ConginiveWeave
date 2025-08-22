import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface Capability {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  icon: string;
}

const capabilities: Capability[] = [
  {
    id: "rpa",
    title: "Robotic Process Automation (RPA)",
    shortTitle: "Robotic Process Automation (RPA)",
    description: "Artificial Intelligence refers to the development of computer systems that can perform tasks that would typically require human intelligence. It involves the creation of algorithms and models that enable machines to learn, reason, perceive, and make decisions.\n\nThere are generally two types of AI: Narrow or Weak AI, which is designed to perform specific tasks, and General or Strong AI, which possesses human-level intelligence and can handle a wide range of tasks.",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/071f79ad0f508fc4152501870e57e1ba287c36e3?width=2103",
    icon: "origami-bird"
  },
  {
    id: "data",
    title: "Data Analysis and Visualization",
    shortTitle: "Data Analysis and Visualization",
    description: "Advanced data analytics and visualization capabilities that transform raw data into actionable insights. Our AI-powered tools help you understand complex patterns and trends in your business data.",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/071f79ad0f508fc4152501870e57e1ba287c36e3?width=2103",
    icon: "chart"
  },
  {
    id: "research",
    title: "Insightful market research for strategic business decisions",
    shortTitle: "Market Research",
    description: "Artificial Intelligence refers to the development of computer systems that can perform tasks that would typically require human intelligence. It involves the creation of algorithms and models that enable machines to learn, reason, perceive, and make decisions.\n\nThere are generally two types of AI: Narrow or Weak AI, which is designed to perform specific tasks, and General or Strong AI, which possesses human-level intelligence and can handle a wide range of tasks.",
    image: "https://api.builder.io/api/v1/image/assets/TEMP/071f79ad0f508fc4152501870e57e1ba287c36e3?width=2103",
    icon: "arrows"
  }
];

export default function CapabilitiesSection() {
  const [activeTab, setActiveTab] = useState("research");
  const activeCapability = capabilities.find(cap => cap.id === activeTab) || capabilities[2];

  return (
    <section className="w-full bg-[#1F1F1F] py-20 mt-32">
      <div className="max-w-[1866px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-white font-manrope text-sm font-medium leading-[30px] mb-8">
            [possibilities]
          </p>
          <h2 className="text-[60px] font-sora font-normal leading-[70px] tracking-[-3px] text-white max-w-[746px] mx-auto">
            Cutting-edge capabilities of our AI solutions
          </h2>
        </div>

        {/* Tabs */}
        <div className="max-w-[1331px] mx-auto">
          {/* Tab buttons */}
          <div className="flex gap-[18px] mb-8">
            {capabilities.map((capability) => (
              <button
                key={capability.id}
                onClick={() => setActiveTab(capability.id)}
                className={`w-[432px] h-[147px] rounded-[25px] border border-[#3F3F3F] p-6 flex items-center gap-6 transition-all ${
                  activeTab === capability.id 
                    ? 'bg-[#282828] relative' 
                    : 'bg-[#282828] hover:bg-[#333]'
                }`}
              >
                {/* Active indicator glow */}
                {activeTab === capability.id && (
                  <div className="absolute inset-0 rounded-[25px] bg-gradient-to-r from-[#3580C7]/20 to-transparent blur-[50px]"></div>
                )}
                
                {/* Icon */}
                <div className="w-[55px] h-[55px] flex-shrink-0 relative z-10">
                  {capability.icon === "arrows" && (
                    <svg className="w-full h-full" viewBox="0 0 49 48" fill="none">
                      <path d="M35.2448 4.5022C35.304 4.49941 35.3633 4.50137 35.4221 4.50806L43.1571 5.47193C43.7711 5.54381 44.2103 6.10453 44.137 6.7229L43.192 14.5188C43.1194 15.1414 42.5557 15.5842 41.9387 15.5032C41.3242 15.4256 40.8898 14.8591 40.9704 14.2405L41.5926 9.13989L25.8931 21.5061L25.9018 39.6702L29.5192 36.0344C30.0942 35.5094 30.6953 35.6486 31.0894 36.0344C31.5196 36.4727 31.5196 37.1782 31.0894 37.6165L25.5732 43.1741C25.1381 43.6074 24.438 43.6074 24.0029 43.1741L18.4838 37.6165C18.0459 37.1768 18.0459 36.4624 18.4838 36.0227C18.9205 35.5796 19.6319 35.5796 20.0686 36.0227L23.6714 39.6526L23.6598 21.5383C18.466 17.3746 13.2227 13.2639 7.98348 9.14282L8.60577 14.2405C8.68636 14.8591 8.25191 15.4256 7.63745 15.5032C7.02467 15.5771 6.46855 15.1363 6.39579 14.5188L5.43909 6.7229C5.36575 6.10555 5.80332 5.54529 6.41614 5.47193L14.154 4.50806C14.7678 4.43416 15.3244 4.87673 15.3956 5.49536C15.4694 6.10869 15.0384 6.66716 14.4302 6.74634L9.35891 7.37036C14.4977 11.4116 19.6493 15.4479 24.759 19.5403L40.2143 7.37036L35.1459 6.74634C34.5366 6.66862 34.1039 6.1097 34.1776 5.49536C34.2417 4.94454 34.6947 4.52298 35.2448 4.5022Z" fill="#3580C7"/>
                    </svg>
                  )}
                  {capability.icon === "chart" && (
                    <svg className="w-full h-full stroke-[#909090] stroke-2" fill="none" viewBox="0 0 55 55">
                      <path d="M35.5205 24.0625L28.6455 30.9375L24.0622 26.3542L17.1872 33.2292" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M33.2292 10.3125H13.5125C12.3924 10.3125 11.8323 10.3125 11.4045 10.5305C11.0282 10.7222 10.7222 11.0282 10.5305 11.4045C10.3125 11.8323 10.3125 12.3924 10.3125 13.5125V41.4875C10.3125 42.6076 10.3125 43.1677 10.5305 43.5955C10.7222 43.9718 11.0282 44.2778 11.4045 44.4695C11.8323 44.6875 12.3924 44.6875 13.5125 44.6875H41.4875C42.6076 44.6875 43.1677 44.6875 43.5955 44.4695C43.9718 44.2778 44.2778 43.9718 44.4695 43.5955C44.6875 43.1677 44.6875 42.6076 44.6875 41.4875V21.7708" strokeLinecap="round"/>
                      <circle cx="42.3962" cy="12.6042" r="4.72917" strokeLinecap="round"/>
                    </svg>
                  )}
                  {capability.icon === "origami-bird" && (
                    <div className="w-full h-full bg-[#909090] rounded"></div>
                  )}
                </div>
                
                {/* Text */}
                <div className="flex-1 text-left relative z-10">
                  <h3 className={`text-xl font-sora font-normal leading-[25px] tracking-[-0.6px] ${
                    activeTab === capability.id ? 'text-[#F0F2F4]' : 'text-[#909090]'
                  }`}>
                    {capability.shortTitle}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="w-full h-[653px] bg-[#282828] border border-[#3F3F3F] rounded-[25px] p-8">
            <div className="flex gap-8 h-full">
              {/* Image */}
              <div className="w-[522px] h-[629px] rounded-[25px] overflow-hidden bg-[#D9D9D9] relative">
                <img 
                  src={activeCapability.image} 
                  alt={activeCapability.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#A2BBE4]"></div>
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col justify-between py-8">
                <div>
                  <h3 className="text-[40px] font-sora font-normal leading-[45px] tracking-[-1.2px] text-[#F0F2F4] mb-8 max-w-[588px]">
                    {activeCapability.title}
                  </h3>
                  
                  <p className="text-white font-manrope text-base font-medium leading-[30px] max-w-[595px] whitespace-pre-line">
                    {activeCapability.description}
                  </p>
                </div>

                {/* Explore more button */}
                <button className="w-[170px] h-[55px] border border-gradient-primary rounded-[15px] flex items-center justify-center gap-3 group hover:bg-gradient-primary transition-all">
                  <span className="text-white font-manrope text-sm font-medium tracking-[0.14px]">
                    Explore more
                  </span>
                  <ArrowUpRight className="w-2.5 h-2.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
