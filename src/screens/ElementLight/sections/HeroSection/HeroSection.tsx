import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { StarIcon, CheckIcon } from "lucide-react";

export const HeroSection = (): JSX.Element => {
  return (
    <section className="w-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 lg:py-24 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0050B2" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Content */}
          <div className="flex flex-col space-y-8">
            {/* Rating Badge */}
            <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg w-fit border border-blue-100">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-gray-700 font-semibold">4.9/5</span>
              <span className="text-gray-500">rating by 25,000+ customers</span>
            </div>

            {/* Main Headlines */}
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                <span className="text-gray-900">Get Closer to Your Goals with</span>
                <br />
                <span className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] bg-clip-text text-transparent">
                  Accrefin Solutions
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                Compare offers from 50+ lenders. Instant eligibility. Transparent approval.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="space-y-3">
              {[
                "25+ Years of Financial Expertise",
                "₹1,00,000 Crore+ Disbursed",
                "275+ Bank & NBFC Partners"
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckIcon className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700 font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Check Eligibility
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-2 border-[#0050B2] text-[#0050B2] hover:bg-[#0050B2] hover:text-white px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300"
              >
                Get Free CIBIL Score
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0050B2]">50+</div>
                <div className="text-sm text-gray-500">Banks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0050B2]">₹1000Cr+</div>
                <div className="text-sm text-gray-500">Disbursed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#0050B2]">4000+</div>
                <div className="text-sm text-gray-500">Cities</div>
              </div>
            </div>
          </div>

          {/* Right Side - Mobile App Illustration */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="waves" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M0,30 Q15,10 30,30 T60,30" fill="none" stroke="#0050B2" strokeWidth="2"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#waves)" />
                </svg>
              </div>

              {/* Main Dashboard Card */}
              <Card className="w-[400px] h-[500px] bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl border border-gray-200 relative z-10">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Loan Dashboard</h3>
                        <p className="text-gray-500">Your financial journey</p>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-r from-[#0050B2] to-[#003d8a] rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">A</span>
                      </div>
                    </div>

                    {/* Credit Score */}
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Credit Score</p>
                          <p className="text-2xl font-bold text-green-600">750</p>
                        </div>
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                            <CheckIcon className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Loan Options */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900">Available Loans</h4>
                      {[
                        { name: "Personal Loan", amount: "₹5,00,000", rate: "10.5%" },
                        { name: "Home Loan", amount: "₹50,00,000", rate: "8.5%" },
                        { name: "Business Loan", amount: "₹10,00,000", rate: "12%" }
                      ].map((loan, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{loan.name}</p>
                            <p className="text-sm text-gray-500">Up to {loan.amount}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-[#0050B2]">{loan.rate}</p>
                            <p className="text-xs text-gray-500">Interest Rate</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-3">
                      <Button size="sm" className="bg-[#0050B2] hover:bg-[#003d8a] text-white">
                        Apply Now
                      </Button>
                      <Button size="sm" variant="outline" className="border-[#0050B2] text-[#0050B2]">
                        Compare
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                <span className="text-white font-bold text-sm">Fast</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <CheckIcon className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};