export default function FeatureCards() {
  return (
    <section className="w-full max-w-[1882px] mx-auto mt-[180px] flex gap-[22px]">
      {/* Chatbot Card */}
      <div className="w-[673px] h-[561px] relative rounded-[25px] overflow-hidden bg-gradient-dark">
        {/* Background images and overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[#343F78]"></div>
          
          {/* Robot image */}
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/3f6c5ab7a852d7dc3bf08e63d17cc51cb425d3a1?width=1980" 
            alt="AI Robot" 
            className="absolute right-[-158px] top-[-200px] w-[990px] h-[742px]"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-500/20 to-transparent"></div>
          
          {/* Tag buttons */}
          <div className="absolute top-[109px] left-[67px] flex gap-4">
            <div className="px-5 py-1 border border-white rounded-[15px]">
              <span className="text-white font-manrope text-xs font-normal">Solutions</span>
            </div>
            <div className="px-5 py-1 border border-white rounded-[15px]">
              <span className="text-white font-manrope text-xs font-normal">Plugins</span>
            </div>
          </div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 p-16 h-full flex flex-col justify-between">
          <h3 className="text-[30px] font-['DM Sans'] font-medium leading-[35px] tracking-[-0.9px] text-white max-w-[378px] mt-16">
            Transform customer support with intelligent AI chatbots for seamless and effortless service
          </h3>
          
          {/* Social media icons */}
          <div className="flex gap-4 items-center mb-8">
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/3754e4ee70c3d689744b3f5e5b75ed64f9228031?width=104" alt="Messenger" className="w-[52px] h-[53px]" />
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/486f335ee90390909672935367c6f3db06364614?width=92" alt="Skype" className="w-[46px] h-[48px]" />
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/4a894ed2525b502007cd4be23c83ac1a8b3c47c7?width=106" alt="Telegram" className="w-[53px] h-[53px]" />
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/85da991bed286c0f955b9535f52de7f1728b376e?width=108" alt="Discord" className="w-[54px] h-[54px]" />
          </div>
        </div>

        {/* Arrow button */}
        <div className="absolute bottom-[85px] right-[94px] w-[94px] h-[85px]">
          <div className="w-full h-full bg-white rounded-tl-[25px] relative">
            <div className="absolute top-[9px] right-[9px] w-[54px] h-[54px] bg-[#333] rounded-[20px] flex items-center justify-center">
              <svg className="w-3 h-3 stroke-white" fill="none" viewBox="0 0 12 12">
                <path d="M1 11L11 1M11 1L11 9.66667M11 1L2.33333 1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Card */}
      <div className="w-[673px] h-[561px] relative rounded-[25px] overflow-hidden bg-[#111]">
        {/* Background */}
        <div className="absolute inset-0 bg-[#56619E]"></div>
        
        {/* Large background image */}
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/fc75c775a1c5a4b97c2e7333ebd3f73dad9b3976?width=2172" 
          alt="AI Dashboard" 
          className="absolute left-[-216px] top-[243px] w-[1086px] h-[1086px]"
        />
        
        {/* Gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-[163px] bg-gradient-to-t from-[#333D74] to-transparent"></div>
        
        {/* Content */}
        <div className="relative z-10 p-16 h-full flex flex-col justify-between">
          {/* Chart icon */}
          <div className="w-[55px] h-[55px] mt-4">
            <svg className="w-full h-full stroke-white stroke-2" fill="none" viewBox="0 0 55 55">
              <path d="M35.5205 24.0625L28.6455 30.9375L24.0622 26.3542L17.1872 33.2292" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M33.2292 10.3125H13.5125C12.3924 10.3125 11.8323 10.3125 11.4045 10.5305C11.0282 10.7222 10.7222 11.0282 10.5305 11.4045C10.3125 11.8323 10.3125 12.3924 10.3125 13.5125V41.4875C10.3125 42.6076 10.3125 43.1677 10.5305 43.5955C10.7222 43.9718 11.0282 44.2778 11.4045 44.4695C11.8323 44.6875 12.3924 44.6875 13.5125 44.6875H41.4875C42.6076 44.6875 43.1677 44.6875 43.5955 44.4695C43.9718 44.2778 44.2778 43.9718 44.4695 43.5955C44.6875 43.1677 44.6875 42.6076 44.6875 41.4875V21.7708" strokeLinecap="round"/>
              <circle cx="42.3962" cy="12.6042" r="4.72917" strokeLinecap="round"/>
            </svg>
          </div>
          
          <div>
            <h3 className="text-[25px] font-['DM Sans'] font-medium leading-[35px] tracking-[-0.75px] text-white max-w-[479px] mb-6">
              All-in-One AI solutions dashboard for smarter business insights & innovation.
            </h3>
            
            <p className="text-white font-manrope text-base font-medium leading-[30px] max-w-[417px]">
              Explore our comprehensive AI solutions dashboard designed to provide actionable business insights and drive innovation
            </p>
          </div>
        </div>

        {/* Arrow button */}
        <div className="absolute bottom-[85px] right-[94px] w-[94px] h-[85px]">
          <div className="w-full h-full bg-white rounded-tl-[25px] relative">
            <div className="absolute top-[9px] right-[9px] w-[54px] h-[54px] bg-[#333] rounded-[20px] flex items-center justify-center">
              <svg className="w-3 h-3 stroke-white" fill="none" viewBox="0 0 12 12">
                <path d="M1 11L11 1M11 1L11 9.66667M11 1L2.33333 1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Right side cards stack */}
      <div className="flex flex-col gap-[22px]">
        {/* 500K+ Happy clients card */}
        <div className="w-[494px] h-[181px] relative rounded-[25px] overflow-hidden">
          {/* Background image */}
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/ad33659c33381eac40061641b81f19d65a13ad9f?width=988" 
            alt="" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Blurred overlay */}
          <div className="absolute inset-0 bg-[#AC8DE0] opacity-60 blur-[15px]"></div>
          
          {/* Content */}
          <div className="relative z-10 p-8 h-full flex flex-col justify-center items-center text-center">
            <div className="text-[80px] font-manrope font-bold leading-[35px] tracking-[-2.4px] text-black mb-2 stroke-black stroke-1">
              500K+
            </div>
            <p className="text-[#F8E1E1] font-manrope text-base font-medium">
              Happy clients
            </p>
          </div>
        </div>

        {/* OpenAI Integration card */}
        <div className="w-[494px] h-[358px] relative rounded-[25px] overflow-hidden bg-gradient-primary">
          {/* Background images */}
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/ae488ff3162cde56564813620e8c6403e4c8473f?width=1182" 
            alt="" 
            className="absolute left-[-80px] top-[-54px] w-[591px] h-[591px]"
          />
          
          <div className="absolute inset-0 bg-[#84AFDB]"></div>
          <div className="absolute inset-0 bg-gradient-primary opacity-30"></div>
          
          {/* Content */}
          <div className="relative z-10 p-10 h-full flex flex-col justify-between">
            <h3 className="text-[25px] font-['DM Sans'] font-medium leading-[35px] tracking-[-0.75px] text-white max-w-[356px]">
              Unlock your full potential with effortless OpenAI integration solutions
            </h3>
            
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/9daf6577b51f7a960b6966c0b3ae8e1fc590497f?width=272" 
              alt="OpenAI Logo" 
              className="w-[136px] h-[35px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
