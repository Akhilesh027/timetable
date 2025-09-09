// src/components/TimetableGenerator.jsx
import React, { useState } from 'react';

const TimetableGenerator = ({ generateTimetable, timetableData }) => {
  const [formData, setFormData] = useState({
    cgpa: '',
    backlogs: '',
    subjects: '',
    hours: ''
  });
  const [errors, setErrors] = useState({});
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.subjects.trim()) newErrors.subjects = 'Subjects are required';
    if (!formData.hours) newErrors.hours = 'Study hours are required';
    if (formData.backlogs < 0) newErrors.backlogs = 'Backlogs cannot be negative';
    if (formData.cgpa < 0 || formData.cgpa > 10) newErrors.cgpa = 'CGPA must be between 0-10';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      generateTimetable(formData);
    }
  };

  return (
    <section id="generator" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">AI Timetable Generator</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get your personalized study plan in seconds with our intelligent algorithm
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-blue-50 rounded-2xl p-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="cgpa">
                  Current CGPA (0-10)
                </label>
                <input
                  type="number"
                  id="cgpa"
                  name="cgpa"
                  min="0"
                  max="10"
                  step="0.1"
                  value={formData.cgpa}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your CGPA"
                />
                {errors.cgpa && <p className="text-red-500 text-sm mt-1">{errors.cgpa}</p>}
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="backlogs">
                  Number of Backlogs
                </label>
                <input
                  type="number"
                  id="backlogs"
                  name="backlogs"
                  min="0"
                  value={formData.backlogs}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Number of subjects with backlogs"
                />
                {errors.backlogs && <p className="text-red-500 text-sm mt-1">{errors.backlogs}</p>}
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="subjects">
                  Subjects (comma separated)
                </label>
                <textarea
                  id="subjects"
                  name="subjects"
                  value={formData.subjects}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Mathematics, Physics, Chemistry"
                ></textarea>
                {errors.subjects && <p className="text-red-500 text-sm mt-1">{errors.subjects}</p>}
              </div>
              
              <div className="mb-8">
                <label className="block text-gray-700 font-medium mb-2" htmlFor="hours">
                  Available Study Hours Per Day
                </label>
                <input
                  type="number"
                  id="hours"
                  name="hours"
                  min="1"
                  max="12"
                  value={formData.hours}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Total study hours available"
                />
                {errors.hours && <p className="text-red-500 text-sm mt-1">{errors.hours}</p>}
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Generate Timetable
              </button>
            </form>
          </div>
          
          <div>
            {timetableData.length > 0 ? (
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-blue-600 text-white py-4 px-6">
                  <h3 className="text-xl font-bold">Your Personalized Study Plan</h3>
                  <p className="text-blue-100">AI-generated for optimal learning</p>
                </div>
                
                <div className="p-6">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead>
                        <tr>
                          <th className="px-4 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Subject
                          </th>
                          <th className="px-4 py-3 bg-gray-50 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Hours/Day
                          </th>
                          <th className="px-4 py-3 bg-gray-50 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Priority
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {timetableData.map((item, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {item.subject}
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                              {item.hours} hours
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-center">
                              {item.isBacklog ? (
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                  High Priority
                                </span>
                              ) : (
                                <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                  Standard
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="mt-8 bg-blue-50 rounded-lg p-4">
                    <h4 className="font-bold text-blue-800 mb-2">AI Recommendations</h4>
                    <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                      <li>Focus more on backlog subjects during your peak productivity hours</li>
                      <li>Take short breaks every 45-60 minutes to maintain focus</li>
                      <li>Review previous day's material for 15 minutes before starting new topics</li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl h-full flex flex-col items-center justify-center p-12 text-center">
                <div className="mb-6">
                  <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">Your AI-Generated Timetable</h3>
                <p className="text-gray-600 max-w-md">
                  Enter your academic details and available study time to get a personalized, optimized study schedule.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimetableGenerator;