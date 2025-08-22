import { ArrowUpRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="w-full max-w-[1883px] mx-auto mt-8 flex flex-col lg:flex-row gap-8">
      {/* Left side - Main content */}
      <div className="flex-1 flex flex-col justify-between">
        {/* Main headline */}
        <div className="max-w-[782px] mt-8 lg:mt-[93px]">
          <h1 className="text-[32px] lg:text-[60px] font-sora font-normal leading-[40px] lg:leading-[70px] tracking-[-1px] lg:tracking-[-1.8px] text-[#111] mb-8 lg:mb-12">
            Transforming industries with cutting-edge AI solutions, empowering businesses
          </h1>
          
          {/* CTA Button */}
          <button className="w-[216px] h-[60px] bg-[#EF6464] rounded-[15px] flex items-center justify-center gap-3 group hover:bg-[#d55555] transition-colors">
            <span className="text-white font-manrope text-base font-medium tracking-[0.01em]">
              Discover
            </span>
            <ArrowUpRight className="w-4 h-4 text-white" />
          </button>
        </div>

        {/* Bottom section with two cards */}
        <div className="flex flex-col lg:flex-row gap-5 mt-8 lg:mt-12">
          {/* 500K Active users card */}
          <div className="w-full lg:w-[420px] h-[275px] relative rounded-[25px] overflow-hidden bg-gradient-primary">
            {/* Background image */}
            <div className="absolute inset-0 opacity-50">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/1f7b9d5d6a7296ca24500915954251a9d59d66d6?width=1098" 
                alt="" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-primary opacity-40"></div>
            
            {/* Content */}
            <div className="relative z-10 p-10 h-full flex flex-col justify-between">
              <h3 className="text-[25px] font-sora font-normal leading-[35px] tracking-[-0.75px] text-white max-w-[218px]">
                How we're making an impact
              </h3>
              
              <div>
                <div className="text-[60px] font-sora font-bold leading-[35px] tracking-[-1.8px] bg-gradient-primary bg-clip-text text-transparent mb-4">
                  500K
                </div>
                <p className="text-white font-manrope text-base font-medium leading-[30px]">
                  Active users every day
                </p>
              </div>
            </div>
          </div>

          {/* AI Transformation card */}
          <div className="w-full lg:w-[420px] h-[274px] relative rounded-[25px] overflow-hidden bg-gradient-secondary">
            {/* Background elements */}
            <div className="absolute inset-0">
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/54fa7bf351ae79c7e7a62738871014a13cddf0f6?width=588" 
                alt="" 
                className="absolute right-0 top-[81px] w-[294px] h-[295px]"
              />
              
              {/* X logo */}
              <svg className="absolute left-[284px] top-[145px] w-[123px] h-[129px] fill-white" viewBox="0 0 123 129">
                <path d="M28.1493 42.1731L0 0.0347772L31.209 0L59.3582 42.1731H28.1493Z" />
                <path d="M120.552 0H91.1791L0 129H33.0448L120.552 0Z" />
                <path d="M91.1791 129L64.2537 87.4471H94.2388L123 129H91.1791Z" />
              </svg>
            </div>
            
            {/* Content */}
            <div className="relative z-10 p-11 h-full flex flex-col justify-between">
              <h3 className="text-[25px] font-sora font-normal leading-[35px] tracking-[-0.75px] text-white max-w-[225px]">
                Transforming the way you think with Aiero Startup
              </h3>
              
              <div className="flex items-center gap-2">
                <span className="text-white font-manrope text-sm font-medium leading-[27px] tracking-[0.14px]">
                  Explore more
                </span>
                <div className="w-[111px] h-[1px] bg-white"></div>
                <ArrowUpRight className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Image section */}
      <div className="w-full lg:w-[907px] h-[400px] lg:h-[855px] relative rounded-[25px] overflow-hidden bg-[#C4C4C4]">
        {/* Background */}
        <div className="absolute inset-0 bg-[#A2BBE4]"></div>
        
        {/* Main image would go here */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50"></div>
        
        {/* Text overlay */}
        <div className="absolute bottom-[109px] left-[85px]">
          <h2 className="text-[40px] font-sora font-semibold leading-[40px] tracking-[-1.2px] text-white max-w-[237px]">
            Innovating with Neural Networks
          </h2>
        </div>

        {/* Stats overlay card */}
        <div className="absolute bottom-[85px] right-[115px] w-[500px] h-[174px] bg-white/90 backdrop-blur-[15px] rounded-[25px] p-6">
          <div className="flex gap-4">
            {/* Video thumbnail */}
            <div className="w-[190px] h-[157px] bg-[#6485DF] rounded-[20px] relative overflow-hidden">
              <div className="absolute inset-0 bg-[#A2BBE4]"></div>
              
              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-[28px] h-[28px] border-2 border-white rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 fill-white ml-1" viewBox="0 0 11 13">
                    <path d="M10.5 5.63398C11.1667 6.01888 11.1667 6.98113 10.5 7.36603L2.25 12.1292C1.58333 12.5141 0.75 12.0329 0.75 11.2631L0.750001 1.73686C0.750001 0.967059 1.58333 0.485934 2.25 0.870835L10.5 5.63398Z" />
                  </svg>
                </div>
              </div>
              
              <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-manrope text-base font-semibold">
                Watch reels
              </p>
            </div>

            {/* Stats */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="text-[50px] font-sora font-semibold leading-[35px] tracking-[-1.5px] bg-gradient-secondary bg-clip-text text-transparent mb-4">
                350+
              </div>
              <p className="text-[#333] font-sora text-xl font-normal leading-[25px] tracking-[-0.6px]">
                Creative specialist in our team
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
