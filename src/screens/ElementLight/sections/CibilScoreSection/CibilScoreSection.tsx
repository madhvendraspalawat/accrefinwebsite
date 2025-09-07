import React, { useState, useEffect } from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { CheckIcon } from "lucide-react";

export const CibilScoreSection = (): JSX.Element => {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const targetScore = 750;

  // Animate score on component mount
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          // Animate score from 0 to target
          const duration = 2000; // 2 seconds
          const steps = 60;
          const increment = targetScore / steps;
          let current = 0;
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= targetScore) {
              current = targetScore;
              clearInterval(timer);
            }
            setAnimatedScore(Math.round(current));
          }, duration / steps);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('cibil-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [isVisible, targetScore]);

  // Score factors with animated progress
  const scoreFactors = [
    { factor: "Payment History", score: 95, color: "bg-green-500", delay: "0.5s" },
    { factor: "Credit Utilization", score: 78, color: "bg-yellow-500", delay: "0.7s" },
    { factor: "Credit Age", score: 85, color: "bg-blue-500", delay: "0.9s" },
    { factor: "Credit Mix", score: 72, color: "bg-purple-500", delay: "1.1s" },
  ];

  // Get score color and label
  const getScoreInfo = (score: number) => {
    if (score >= 750) return { color: "text-green-500", label: "Excellent", bgColor: "from-green-400 to-emerald-500" };
    if (score >= 700) return { color: "text-blue-500", label: "Good", bgColor: "from-blue-400 to-cyan-500" };
    if (score >= 650) return { color: "text-yellow-500", label: "Fair", bgColor: "from-yellow-400 to-orange-500" };
    return { color: "text-red-500", label: "Poor", bgColor: "from-red-400 to-pink-500" };
  };

  const scoreInfo = getScoreInfo(animatedScore);
  const scorePercentage = ((animatedScore - 300) / (900 - 300)) * 100;

  return (
    <section 
      id="cibil-section"
      className="w-full py-12 relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
    >
      {/* Simplified Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-10 left-10 w-48 h-48 bg-gradient-to-r from-blue-400/15 to-purple-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-gradient-to-r from-indigo-400/15 to-cyan-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-blue-400 rounded-full animate-bounce delay-300"></div>
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-700"></div>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Side - Content */}
          <div className="space-y-6">
            {/* Header with Gradient Background */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0050B2]/10 to-transparent rounded-xl blur-xl"></div>
              <div className="relative bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/50 shadow-lg">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#0050B2] to-[#003d8a] rounded-lg flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 00-2-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v4" />
                      </svg>
                    </div>
                    <span className="text-sm font-bold text-[#0050B2] tracking-wider uppercase">
                      Credit Health
                    </span>
                  </div>
                  
                  <h2 className="text-3xl lg:text-4xl font-bold leading-tight">
                    <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      Know Your
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-[#0050B2] to-[#003d8a] bg-clip-text text-transparent">
                      CIBIL Score
                    </span>
                    <br />
                    <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                      Instantly
                    </span>
                  </h2>
                  
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Monitor your credit score for free and get personalized tips to improve your financial health
                  </p>
                </div>
              </div>
            </div>

            {/* Benefits with Check Icons */}
            <div className="space-y-3">
              {[
                "Free credit score check - no hidden charges",
                "Monthly credit report updates",
                "Personalized improvement recommendations"
              ].map((benefit, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-6 h-6 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <CheckIcon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-300">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button with Hover Animation */}
            <div className="pt-2">
              <Button 
                size="lg"
                className="group relative bg-gradient-to-r from-[#0050B2] to-[#003d8a] hover:from-[#003d8a] hover:to-[#002d66] text-white px-8 py-3 text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Check Your Score Now
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                
                {/* Animated Background Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Button>
            </div>
          </div>

          {/* Right Side - Credit Score Visualization */}
          <div className="flex justify-center">
            <Card className="w-full max-w-md bg-white/90 backdrop-blur-lg shadow-xl border border-white/50 rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="text-center space-y-6">
                  {/* Header */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-900">Your Credit Score</h3>
                    <p className="text-sm text-gray-500">Updated monthly • Free forever</p>
                  </div>

                  {/* Animated Score Gauge */}
                  <div className="relative w-48 h-48 mx-auto">
                    {/* Background Circle */}
                    <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="#e5e7eb"
                        strokeWidth="6"
                        fill="none"
                      />
                      
                      {/* Animated Progress Circle with Glow */}
                      <circle
                        cx="50"
                        cy="50"
                        r="40"
                        stroke="url(#scoreGradient)"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${(scorePercentage / 100) * 251.2} 251.2`}
                        strokeLinecap="round"
                        className="transition-all duration-2000 ease-out drop-shadow-lg"
                        style={{
                          filter: `drop-shadow(0 0 6px ${scoreInfo.color.includes('green') ? '#10b981' : scoreInfo.color.includes('blue') ? '#3b82f6' : '#f59e0b'})`
                        }}
                      />
                      
                      <defs>
                        <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor={scoreInfo.color.includes('green') ? '#10b981' : scoreInfo.color.includes('blue') ? '#3b82f6' : '#f59e0b'} />
                          <stop offset="100%" stopColor={scoreInfo.color.includes('green') ? '#059669' : scoreInfo.color.includes('blue') ? '#2563eb' : '#d97706'} />
                        </linearGradient>
                      </defs>
                    </svg>
                    
                    {/* Glowing Score Text */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className={`text-5xl font-bold ${scoreInfo.color} drop-shadow-lg`}>
                          {animatedScore}
                        </div>
                        <div className={`text-base font-semibold ${scoreInfo.color} mt-1`}>
                          {scoreInfo.label}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">out of 900</div>
                      </div>
                    </div>

                    {/* Floating Sparkles */}
                    {isVisible && (
                      <>
                        <div className="absolute top-4 right-6 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping"></div>
                        <div className="absolute bottom-6 left-4 w-1 h-1 bg-blue-400 rounded-full animate-ping delay-500"></div>
                      </>
                    )}
                  </div>

                  {/* Score Range Indicator */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-red-500">Poor</span>
                      <span className="text-yellow-500">Fair</span>
                      <span className="text-blue-500">Good</span>
                      <span className="text-green-500">Excellent</span>
                    </div>
                    <div className="w-full h-2 bg-gradient-to-r from-red-500 via-yellow-500 via-blue-500 to-green-500 rounded-full shadow-inner"></div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>300</span>
                      <span>550</span>
                      <span>700</span>
                      <span>900</span>
                    </div>
                  </div>

                  {/* Animated Score Factors */}
                  <div className="space-y-3 pt-4 border-t border-gray-100">
                    <h4 className="font-bold text-gray-900">Score Factors</h4>
                    {scoreFactors.map((item, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium text-gray-700">{item.factor}</span>
                          <span className="text-xs font-bold text-gray-900">{item.score}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                          <div 
                            className={`h-1.5 ${item.color} rounded-full transition-all duration-1000 ease-out shadow-sm`}
                            style={{ 
                              width: isVisible ? `${item.score}%` : '0%',
                              animationDelay: item.delay,
                              boxShadow: `0 0 6px ${item.color.includes('green') ? '#10b981' : item.color.includes('yellow') ? '#f59e0b' : item.color.includes('blue') ? '#3b82f6' : '#8b5cf6'}40`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Action */}
                  <div className="pt-3">
                    <button className="w-full bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 hover:shadow-lg text-sm">
                      View Detailed Report
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Custom Styles for Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .transition-all.duration-2000 {
          transition-duration: 2000ms;
        }
        
        .shadow-3xl {
          box-shadow: 0 35px 60px -12px rgba(0, 0, 0, 0.25);
        }
      `}</style>
    </section>
  );
};