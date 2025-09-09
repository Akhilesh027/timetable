// src/components/HowItWorks.jsx
import React from 'react';
import { FaUser, FaClipboardList, FaRobot, FaChartLine } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaUser className="text-4xl text-blue-600" />,
      title: "Enter Your Details",
      description: "Provide your academic information, subjects, and available study time."
    },
    {
      icon: <FaClipboardList className="text-4xl text-blue-600" />,
      title: "AI Analyzes Your Needs",
      description: "Our algorithm evaluates your strengths, weaknesses, and goals."
    },
    {
      icon: <FaRobot className="text-4xl text-blue-600" />,
      title: "Generate Your Plan",
      description: "Receive a personalized study schedule optimized for maximum efficiency."
    },
    {
      icon: <FaChartLine className="text-4xl text-blue-600" />,
      title: "Track & Improve",
      description: "Monitor your progress and get recommendations for adjustments."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transform your study routine in just a few simple steps
          </p>
        </div>

        <div className="relative">
          {/* Timeline */}
          <div className="hidden lg:block absolute top-16 left-1/2 transform -translate-x-1/2 h-1 w-4/5 bg-blue-200"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div 
                key={index}
                className="relative bg-white rounded-2xl p-8 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                    {step.icon}
                  </div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg absolute -top-5 left-1/2 transform -translate-x-1/2">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;