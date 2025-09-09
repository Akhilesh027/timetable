// src/components/About.jsx
import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">About AI Study Planner</h2>
            <p className="text-lg text-gray-600 mb-6">
              AI Study Planner was born out of a passion for helping students achieve academic success without the burnout. We understand the challenges of balancing multiple subjects, assignments, and exams.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Our mission is to empower students with intelligent tools that optimize their study time, reduce stress, and improve learning outcomes. By leveraging artificial intelligence, we create personalized study plans that adapt to your unique needs and goals.
            </p>
            <div className="mt-8">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center">
                  <span className="text-xl font-bold">100K+</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">Students Empowered</p>
                  <p className="text-gray-600">Worldwide</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-gray-200 border-2 border-dashed rounded-xl w-full h-96" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;