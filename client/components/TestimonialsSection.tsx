export default function TestimonialsSection() {
  return (
    <section className="w-full py-20 mt-32">
      <div className="max-w-[1879px] mx-auto px-4 flex gap-8">
        {/* Left side - Testimonial */}
        <div className="w-[1119px] h-[792px] bg-[#1F1F1F] rounded-[25px] p-16 flex flex-col justify-between">
          {/* Quote marks */}
          <div className="flex gap-4 mb-8">
            <div className="w-3.5 h-10 bg-white rounded-full transform rotate-[30deg]"></div>
            <div className="w-3.5 h-7 bg-white rounded-full transform rotate-[30deg]"></div>
          </div>

          {/* Testimonial text */}
          <div className="flex-1 flex flex-col justify-center">
            <blockquote className="text-[25px] font-sora font-normal leading-[35px] tracking-[-0.75px] text-white max-w-[849px] mb-8">
              "Working with Aiero has been a game-changer for our business. Their AI solutions have revolutionized our operations, enabling us to automate repetitive tasks and make data-driven decisions with ease. We couldn't be happier with the results."
            </blockquote>
            
            <cite className="text-white font-manrope text-base font-normal leading-[35px] not-italic">
              - John Anderson, CEO of XYZ Company
            </cite>
          </div>

          {/* Navigation */}
          <div className="w-[176px] h-[60px] bg-white rounded-[25px] flex items-center justify-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded">
              <svg className="w-4 h-4 stroke-[#111]" fill="none" viewBox="0 0 12 12">
                <path d="M11 1L1 11M1 1L1 9.66667M1 1L9.66667 1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded">
              <svg className="w-4 h-4 stroke-[#111]" fill="none" viewBox="0 0 12 12">
                <path d="M1 11L11 1M11 1L11 9.66667M11 1L2.33333 1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Right side - Stats */}
        <div className="w-[740px] h-[792px] bg-gradient-primary rounded-[25px] relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[#A2BBE4] opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-primary opacity-50"></div>
          
          {/* Content */}
          <div className="relative z-10 p-16 h-full flex flex-col justify-between">
            <div>
              <p className="text-white font-manrope text-sm font-medium leading-[30px] mb-8">
                [ testimonials ]
              </p>
              <h2 className="text-[60px] font-sora font-normal leading-[70px] tracking-[-3px] text-white max-w-[656px] mb-8">
                Discover what our clients have to say about our AI solutions
              </h2>
            </div>

            <div>
              <div className="text-[100px] font-sora font-semibold leading-[50px] tracking-[-5px] text-[#74E8F0] mb-4">
                250+
              </div>
              <p className="text-white font-manrope text-xl font-semibold leading-[35px]">
                Happy clients
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
