import { Search } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full max-w-[1883px] mx-auto h-[105px] bg-white rounded-[25px] flex items-center justify-between px-4 lg:px-8 shadow-sm">
      {/* Left section - Menu icon and Logo */}
      <div className="flex items-center gap-4">
        {/* Menu Icon */}
        <div className="w-5 h-5 flex flex-col justify-between">
          <div className="w-full grid grid-cols-2 gap-1">
            <div className="w-2 h-2 bg-black rounded-sm"></div>
            <div className="w-2 h-2 bg-black rounded-sm"></div>
            <div className="w-2 h-2 bg-black rounded-sm"></div>
            <div className="w-2 h-2 bg-black rounded-sm"></div>
          </div>
        </div>
        
        {/* Logo */}
        <div className="text-[27px] font-earth text-[#1F1F1F] font-normal">
          AIero
        </div>
      </div>

      {/* Center section - Navigation */}
      <nav className="hidden lg:flex items-center bg-white rounded-[10px] h-[38px] relative">
        {/* Active indicator */}
        <div className="absolute left-0 top-0 w-[103px] h-[38px] bg-[#1F1F1F] rounded-[10px]"></div>
        
        {/* Navigation Items */}
        <div className="flex items-center space-x-8 px-6 relative z-10">
          <a href="#" className="text-white text-sm font-manrope font-bold uppercase tracking-wider">
            Home
          </a>
          <div className="relative">
            <a href="#" className="text-[#333] text-sm font-manrope font-bold uppercase tracking-wider">
              Pages
            </a>
            <svg className="w-1.5 h-2 absolute -right-4 top-1/2 -translate-y-1/2 fill-[#333]" viewBox="0 0 6 5">
              <path d="M3.48512 0.615836C4.11825 -0.00326741 5.18427 0.445301 5.18427 1.33082L5.18427 3.96704C5.18427 4.51932 4.73655 4.96704 4.18427 4.96704L1.48834 4.96704C0.592022 4.96704 0.148343 3.87871 0.789189 3.25206L3.48512 0.615836Z" />
            </svg>
          </div>
          <div className="relative">
            <a href="#" className="text-[#333] text-sm font-manrope font-bold uppercase tracking-wider">
              Services
            </a>
            <svg className="w-1.5 h-2 absolute -right-4 top-1/2 -translate-y-1/2 fill-[#333]" viewBox="0 0 6 5">
              <path d="M3.48512 0.615836C4.11825 -0.00326741 5.18427 0.445301 5.18427 1.33082L5.18427 3.96704C5.18427 4.51932 4.73655 4.96704 4.18427 4.96704L1.48834 4.96704C0.592022 4.96704 0.148343 3.87871 0.789189 3.25206L3.48512 0.615836Z" />
            </svg>
          </div>
          <div className="relative">
            <a href="#" className="text-[#333] text-sm font-manrope font-bold uppercase tracking-wider">
              Shop
            </a>
            <svg className="w-1.5 h-2 absolute -right-4 top-1/2 -translate-y-1/2 fill-[#333]" viewBox="0 0 6 5">
              <path d="M3.48512 0.615836C4.11825 -0.00326741 5.18427 0.445301 5.18427 1.33082L5.18427 3.96704C5.18427 4.51932 4.73655 4.96704 4.18427 4.96704L1.48834 4.96704C0.592022 4.96704 0.148343 3.87871 0.789189 3.25206L3.48512 0.615836Z" />
            </svg>
          </div>
          <div className="relative">
            <a href="#" className="text-[#333] text-sm font-manrope font-bold uppercase tracking-wider">
              Blog
            </a>
            <svg className="w-1.5 h-2 absolute -right-4 top-1/2 -translate-y-1/2 fill-[#333]" viewBox="0 0 6 5">
              <path d="M3.48512 0.615836C4.11825 -0.00326741 5.18427 0.445301 5.18427 1.33082L5.18427 3.96704C5.18427 4.51932 4.73655 4.96704 4.18427 4.96704L1.48834 4.96704C0.592022 4.96704 0.148343 3.87871 0.789189 3.25206L3.48512 0.615836Z" />
            </svg>
          </div>
          <a href="#" className="text-[#333] text-sm font-manrope font-bold uppercase tracking-wider">
            Contacts
          </a>
        </div>
      </nav>

      {/* Right section - Search and CTA */}
      <div className="flex items-center gap-2 lg:gap-4">
        <Search className="w-[17px] h-[18px] text-[#333333] hidden md:block" />

        <button className="w-[140px] lg:w-[188px] h-[50px] lg:h-[60px] rounded-[50px] border-2 border-transparent bg-gradient-to-r from-[#45D0BD] to-[#44B6E9] p-[2px] group">
          <div className="w-full h-full bg-white rounded-[48px] flex items-center justify-center group-hover:bg-transparent transition-colors">
            <span className="text-[#333] group-hover:text-white text-center font-manrope text-sm lg:text-base font-semibold transition-colors">
              <span className="hidden lg:inline">Get in Touch</span>
              <span className="lg:hidden">Contact</span>
            </span>
          </div>
        </button>
      </div>
    </header>
  );
}
