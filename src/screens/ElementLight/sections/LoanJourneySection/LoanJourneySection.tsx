import React from "react";

export const LoanJourneySection = (): JSX.Element => {
  const steps = [
    {
      number: "1",
      title: "Check Eligibility",
      description: "Enter basic details and get instant eligibility check",
      icon: "📋"
    },
    {
      number: "2", 
      title: "Compare Offers",
      description: "View personalized offers from 50+ lenders",
      icon: "⚖️"
    },
    {
      number: "3",
      title: "Submit Application", 
      description: "Complete application with minimal documentation",
      icon: "📄"
    },
    {
      number: "4",
      title: "Get Instant Approval",
      description: "Receive funds directly in your bank account",
      icon: "💰"
    }
  ];

  return (
    <section className="w-full py-16 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="steps" width="80" height="80" patternUnits="userSpaceOnUse">
              <circle cx="40" cy="40" r="2" fill="#0050B2"/>
              <circle cx="20" cy="20" r="1" fill="#0050B2"/>
              <circle cx="60" cy="20" r="1" fill="#0050B2"/>
              <circle cx="20" cy="60" r="1" fill="#0050B2"/>
              <circle cx="60" cy="60" r="1" fill="#0050B2"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#steps)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Your Loan Journey in 4 Simple Steps
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get your loan approved and disbursed in just 4 easy steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-[#0050B2] to-gray-200 transform translate-x-8 z-0"></div>
              )}
              
              {/* Step Content */}
              <div className="relative z-10 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                {/* Step Number */}
                <div className="w-16 h-16 bg-gradient-to-r from-[#0050B2] to-[#003d8a] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-4xl mb-4">{step.icon}</div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            Start Your Application
          </button>
        </div>
      </div>
    </section>
  );
};