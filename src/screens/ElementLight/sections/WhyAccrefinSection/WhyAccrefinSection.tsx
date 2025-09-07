import React from "react";
import { CheckIcon, ClockIcon, ShieldCheckIcon, CreditCardIcon, TrendingUpIcon, UsersIcon } from "lucide-react";

export const WhyAccrefinSection = (): JSX.Element => {
  const features = [
    {
      icon: <TrendingUpIcon className="w-8 h-8" />,
      title: "25+ Years of Financial Expertise",
      description: "Decades of experience in helping customers achieve their financial goals"
    },
    {
      icon: <CreditCardIcon className="w-8 h-8" />,
      title: "₹1,00,000 Crore+ Disbursed",
      description: "Trusted by millions of customers across India for their financial needs"
    },
    {
      icon: <UsersIcon className="w-8 h-8" />,
      title: "275+ Bank & NBFC Partners",
      description: "Extensive network ensuring you get the best deals from top lenders"
    },
    {
      icon: <ShieldCheckIcon className="w-8 h-8" />,
      title: "Serving 4000+ Indian Cities",
      description: "Pan-India presence with local expertise and personalized service"
    }
  ];

  return (
    <section className="w-full py-16 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="triangles" width="60" height="60" patternUnits="userSpaceOnUse">
              <polygon points="30,5 55,50 5,50" fill="none" stroke="#0050B2" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#triangles)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Sets Us Apart?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're committed to making your financial journey simple, transparent, and rewarding
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group text-center p-6 rounded-2xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-r from-[#0050B2] to-[#003d8a] rounded-2xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Checkmark */}
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mx-auto mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <CheckIcon className="w-4 h-4 text-green-600" />
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200">
          {[
            { number: "5L+", label: "Happy Customers" },
            { number: "₹1000Cr+", label: "Loans Disbursed" },
            { number: "275+", label: "Partner Banks" },
            { number: "4000+", label: "Cities Covered" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-[#0050B2] mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};