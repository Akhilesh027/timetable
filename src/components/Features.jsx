// src/components/Features.jsx
import React from 'react';
import { FaRobot, FaBook, FaClock, FaChartLine } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaRobot className="text-4xl text-blue-600" />,
      title: 'AI-Powered Scheduling',
      description: 'Our intelligent algorithm creates optimal study plans based on your subjects, goals, and available time.'
    },
    {
      icon: <FaBook className="text-4xl text-blue-600" />,
      title: 'Focus on Weak Subjects',
      description: 'Automatically allocates more time to subjects where you need improvement based on your performance.'
    },
    {
      icon: <FaClock className="text-4xl text-blue-600" />,
      title: 'Time Optimization',
      description: 'Maximizes your study efficiency by considering your peak productivity hours and attention span.'
    },
    {
      icon: <FaChartLine className="text-4xl text-blue-600" />,
      title: 'Progress Tracking',
      description: 'Monitor your study progress and receive personalized recommendations to improve your performance.'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered tools help you study smarter, not harder
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-blue-50 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;