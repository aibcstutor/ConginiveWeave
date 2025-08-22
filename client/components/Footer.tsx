export default function Footer() {
  return (
    <footer className="w-full bg-[#1F1F1F] rounded-t-[25px] py-20 mt-32">
      <div className="max-w-[1843px] mx-auto px-4">
        {/* CTA Section */}
        <div className="text-center mb-20">
          <h2 className="text-[80px] font-sora font-normal leading-[90px] tracking-[-2.4px] bg-gradient-secondary bg-clip-text text-transparent mb-8 max-w-[862px] mx-auto">
            It's blow your mind!
            Meet Neural Networks
          </h2>
          
          <button className="w-[160px] h-[55px] border border-gradient-primary rounded-[15px] flex items-center justify-center gap-3 group hover:bg-gradient-primary transition-all">
            <span className="text-white font-manrope text-sm font-medium tracking-[0.14px]">
              Get a Quote
            </span>
            <svg className="w-2.5 h-2.5 stroke-white" fill="none" viewBox="0 0 12 12">
              <path d="M1 11L11 1M11 1L11 9.66667M11 1L2.33333 1" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Contact Form Section */}
        <div className="flex gap-8 mb-20">
          {/* Left side - Contact info */}
          <div className="flex-1">
            <p className="text-white font-manrope text-sm font-medium leading-[30px] mb-4">
              [ get in touch ]
            </p>
            <h3 className="text-[60px] font-sora font-normal leading-[70px] tracking-[-1.8px] text-white mb-8 max-w-[567px]">
              We are always ready to help you and answer your questions
            </h3>
            <p className="text-white font-manrope text-base font-medium leading-[30px] max-w-[508px] mb-16">
              Pacific hake false trevally queen parrotfish black prickleback mosshead warbonnet sweeper! Greenling sleeper.
            </p>

            {/* Contact Details */}
            <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-white font-manrope text-lg font-bold leading-[40px] mb-2">Call Center</h4>
                <p className="text-white font-manrope text-base font-semibold leading-[28px]">
                  800 100 975 20 34<br />
                  + (123) 1800-234-5678
                </p>
              </div>
              <div>
                <h4 className="text-white font-manrope text-lg font-bold leading-[40px] mb-2">Our Location</h4>
                <p className="text-white font-manrope text-base font-semibold leading-[28px]">
                  USA, New York - 1060<br />
                  Str. First Avenue 1
                </p>
              </div>
            </div>

            <div className="flex gap-8">
              <div>
                <h4 className="text-white font-manrope text-lg font-bold leading-[40px] mb-2">Email</h4>
                <p className="text-white font-manrope text-base font-semibold leading-[28px]">
                  aiero@mail.co
                </p>
                <div className="w-[104px] h-[1px] bg-white mt-2"></div>
              </div>
              
              <div>
                <h4 className="text-white font-manrope text-lg font-bold leading-[40px] mb-2">Social network</h4>
                <div className="flex gap-4">
                  <div className="w-2 h-4 bg-white"></div>
                  <div className="w-4 h-4 bg-white rounded"></div>
                  <div className="w-4 h-4 bg-white"></div>
                  <div className="w-3.5 h-3.5 bg-white"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Contact form */}
          <div className="w-[637px] h-[742px] bg-white rounded-[25px] p-12">
            <h3 className="text-[#333] font-['Plus Jakarta Sans'] text-[28px] font-bold leading-[40px] tracking-[-0.84px] mb-8">
              Get in Touch
            </h3>

            <form className="space-y-6">
              <input
                type="text"
                placeholder="Full name"
                className="w-full h-[50px] border border-[#ADADAD] rounded-[20px] px-5 text-[#898989] font-manrope text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full h-[50px] border border-[#ADADAD] rounded-[20px] px-5 text-[#898989] font-manrope text-sm"
              />
              <input
                type="text"
                placeholder="Subject"
                className="w-full h-[50px] border border-[#ADADAD] rounded-[20px] px-5 text-[#898989] font-manrope text-sm"
              />
              <textarea
                placeholder="Message"
                rows={6}
                className="w-full border border-[#ADADAD] rounded-[20px] p-5 text-[#898989] font-manrope text-sm resize-none"
              />
              
              <button 
                type="submit"
                className="w-[168px] h-[55px] border border-gradient-primary rounded-[15px] flex items-center justify-center gap-3 group hover:bg-gradient-primary transition-all"
              >
                <span className="text-[#333] group-hover:text-white font-manrope text-sm font-medium tracking-[0.14px]">
                  Send message
                </span>
                <svg className="w-2.5 h-2.5 stroke-[#333] group-hover:stroke-white" fill="none" viewBox="0 0 12 12">
                  <path d="M1 11L11 1M11 1L11 9.66667M11 1L2.33333 1" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </form>
          </div>
        </div>

        {/* Company Links */}
        <div className="flex gap-32 mb-16">
          <div className="text-center">
            <div className="text-white font-earth text-[27px] font-normal mb-8">AIero</div>
            <div className="flex gap-4">
              <div className="w-2 h-4 bg-white"></div>
              <div className="w-4 h-4 bg-white rounded"></div>
              <div className="w-4 h-4 bg-white"></div>
              <div className="w-3.5 h-3.5 bg-white"></div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-manrope text-xl font-semibold leading-[30px] mb-4">Company</h4>
            <ul className="text-white font-manrope text-base font-medium leading-[30px] space-y-1">
              <li>/ About</li>
              <li>Expertise</li>
              <li>Sustainability</li>
              <li>News & Media</li>
              <li>Case Studies</li>
              <li>Contacts</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-manrope text-xl font-semibold leading-[30px] mb-4">Services</h4>
            <ul className="text-white font-manrope text-base font-medium leading-[30px] space-y-1">
              <li>Air Freight</li>
              <li>Sea Freight</li>
              <li>Land Transport</li>
              <li>Groupage</li>
              <li>Consultancy</li>
              <li>Value Added Services</li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-[#CBCBCB] pt-8">
          <div className="text-center mb-8">
            <div className="text-[150px] font-manrope font-bold leading-[70px] tracking-[-7.5px] text-transparent stroke-black stroke-1">
              since 2024
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <p className="text-[#BEBEBE] font-manrope text-sm font-medium">
              ©Aiero 2024. All rights reserved.
            </p>
            <p className="text-[#BEBEBE] font-manrope text-sm font-medium">
              Terms of use Privacy Policy
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
