// src/components/Hero.jsx
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Smart Study Timetables with AI
            </h1>
            <p className="mt-6 text-xl text-blue-100 max-w-lg">
              Revolutionize your study routine with AI-powered personalized schedules that maximize your learning efficiency and minimize stress.
            </p>
            <div className="mt-8">
              <a 
                href="#generator" 
                className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-full shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Generate Your Timetable
              </a>
            </div>
          </div>
          <div className="animate-float hidden md:block">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-400 rounded-3xl transform rotate-6"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-6">
                <div className="bg-gray-200 border-2 border-dashed rounded-xl w-full h-64" />
                <div className="mt-4">
                  <h3 className="text-blue-800 font-bold text-xl">AI-Generated Schedule</h3>
                  <div className="mt-4 space-y-3">
                    {['Mathematics: 2.5 hrs', 'Physics: 2 hrs', 'Chemistry: 1.5 hrs', 'English: 1 hr'].map((item, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;