import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { StarIcon } from "lucide-react";

export const TestimonialsSection = (): JSX.Element => {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai, Maharashtra",
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      feedback: "Accrefin made my home loan journey incredibly smooth. Got the best rate from HDFC Bank within 24 hours. Highly recommended!",
      rating: 5,
      loanType: "Home Loan"
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi, NCR",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      feedback: "Quick personal loan approval for my business needs. The team was very professional and transparent about all charges.",
      rating: 5,
      loanType: "Personal Loan"
    },
    {
      name: "Anita Patel",
      location: "Ahmedabad, Gujarat",
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      feedback: "Excellent service! They helped me compare multiple offers and choose the best one. Saved me ₹50,000 in interest.",
      rating: 5,
      loanType: "Business Loan"
    }
  ];

  return (
    <section className="w-full py-16 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="quotes" width="100" height="100" patternUnits="userSpaceOnUse">
              <text x="50" y="50" fontSize="40" textAnchor="middle" fill="#0050B2" opacity="0.3">"</text>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#quotes)" />
        </svg>
      </div>

      <div className="container mx-auto max-w-[1400px] px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how Accrefin has helped thousands of customers achieve their financial goals
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 bg-white relative overflow-hidden"
            >
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Quote Icon */}
                  <div className="text-4xl text-[#0050B2] opacity-20">"</div>

                  {/* Rating */}
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Feedback */}
                  <p className="text-gray-700 leading-relaxed italic">
                    "{testimonial.feedback}"
                  </p>

                  {/* Customer Info */}
                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                    <img
                      src={testimonial.photo}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.location}</p>
                      <div className="inline-block bg-[#0050B2]/10 text-[#0050B2] px-2 py-1 rounded-full text-xs font-medium mt-1">
                        {testimonial.loanType}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-gray-200">
          {[
            { number: "4.9/5", label: "Customer Rating" },
            { number: "25,000+", label: "Happy Customers" },
            { number: "98%", label: "Approval Rate" },
            { number: "24hrs", label: "Average Processing" }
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