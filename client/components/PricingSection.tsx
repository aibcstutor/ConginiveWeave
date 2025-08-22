import { ArrowUpRight } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonStyle: 'outline' | 'filled';
}

const plans: PricingPlan[] = [
  {
    name: "Basic",
    price: "Free",
    period: "",
    description: "Great for private individuals",
    features: [
      "1 User",
      "Unlimited Projects", 
      "Download prototypes",
      "1 Gb workspace"
    ],
    buttonStyle: 'outline'
  },
  {
    name: "Premium",
    price: "$99",
    period: "/mo",
    description: "14 days free period",
    features: [
      "3 Users",
      "Unlimited Projects",
      "Download prototypes", 
      "100 Gb workspace"
    ],
    isPopular: true,
    buttonStyle: 'filled'
  },
  {
    name: "Unlimited",
    price: "$199",
    period: "/mo",
    description: "Great for private individuals",
    features: [
      "100 Users",
      "Unlimited Projects",
      "Download prototypes",
      "100 Gb workspace"
    ],
    buttonStyle: 'outline'
  },
  {
    name: "Ultimate",
    price: "$399",
    period: "/mo", 
    description: "Great for private individuals",
    features: [
      "500 Users",
      "Unlimited Projects",
      "Download prototypes",
      "1000 Gb workspace"
    ],
    buttonStyle: 'outline'
  }
];

export default function PricingSection() {
  return (
    <section className="w-full py-20 mt-32">
      <div className="max-w-[1866px] mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#333] font-manrope text-sm font-medium leading-[30px] mb-8">
            [ pricing ]
          </p>
          <h2 className="text-[60px] font-sora font-normal leading-[70px] tracking-[-3px] text-[#111] max-w-[1015px] mx-auto">
            Choose the plan that fits your needs
          </h2>
        </div>

        {/* Pricing Cards */}
        <div className="flex gap-6 justify-center">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`w-[425px] h-[676px] relative rounded-[25px] border border-[#333] ${
                plan.isPopular ? 'bg-[#F0F2F4]' : 'bg-white'
              }`}
            >
              {/* Popular badge */}
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2">
                  <div className="bg-white rounded-b-[25px] px-8 py-2 relative">
                    <span className="text-[#333] font-manrope text-base font-semibold">
                      Popular
                    </span>
                    
                    {/* Corner decorations */}
                    <div className="absolute -left-7 top-0 w-7 h-6">
                      <svg viewBox="0 0 29 25" className="w-full h-full fill-white">
                        <path d="M0.166021 0.768196C19.1089 4.41082 25.2811 9.53901 28.0376 24.7481L28.0376 0.7682L0.166021 0.768196Z" />
                      </svg>
                    </div>
                    <div className="absolute -right-7 top-0 w-7 h-6">
                      <svg viewBox="0 0 29 25" className="w-full h-full fill-white">
                        <path d="M28.4356 0.768196C9.49266 4.41081 3.32047 9.539 0.563999 24.748L0.564005 0.768191L28.4356 0.768196Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-12 h-full flex flex-col">
                {/* Plan name */}
                <h3 className="text-[40px] font-sora font-normal leading-[24px] tracking-[-1.2px] text-[#111] mb-6">
                  {plan.name}
                </h3>

                {/* Description */}
                <p className={`font-manrope text-base font-semibold leading-[24px] tracking-[-0.48px] mb-8 ${
                  plan.isPopular ? 'text-[#111]' : 'text-[#333]'
                }`}>
                  {plan.description}
                </p>

                {/* Features */}
                <div className="mb-8 flex-1">
                  <ul className="space-y-2">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="text-[#333] font-manrope text-base font-semibold leading-[40px]">
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline">
                    <span className="text-[60px] font-sora font-semibold leading-[60px] tracking-[-1.8px] text-[#111]">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-xl font-sora font-semibold tracking-[-0.6px] text-[#111] ml-1">
                        {plan.period}
                      </span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button 
                  className={`w-[238px] h-[66px] rounded-[15px] flex items-center justify-center gap-3 transition-all ${
                    plan.buttonStyle === 'filled' 
                      ? 'bg-[#1F1F1F] hover:bg-[#333]' 
                      : 'border border-gradient-primary hover:bg-gradient-primary'
                  }`}
                >
                  <span className={`font-manrope text-sm font-medium tracking-[0.14px] ${
                    plan.buttonStyle === 'filled' ? 'text-white' : 'text-[#333]'
                  }`}>
                    Get started
                  </span>
                  <ArrowUpRight className={`w-3.5 h-3 ${
                    plan.buttonStyle === 'filled' ? 'text-white' : 'text-[#333]'
                  }`} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
