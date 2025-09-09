// src/components/StudyMaterials.jsx
import React from 'react';
import { FaDownload, FaFilePdf, FaFileWord, FaFileVideo, FaFileAudio } from 'react-icons/fa';

const StudyMaterials = () => {
  const materials = [
    { id: 1, title: "Calculus Fundamentals", type: "PDF", category: "Mathematics", link: "#" },
    { id: 2, title: "Physics Formulas Handbook", type: "PDF", category: "Physics", link: "#" },
    { id: 3, title: "Organic Chemistry Notes", type: "DOC", category: "Chemistry", link: "#" },
    { id: 4, title: "Literature Analysis Guide", type: "PDF", category: "English", link: "#" },
    { id: 5, title: "Programming Basics Video", type: "Video", category: "Computer Science", link: "#" },
    { id: 6, title: "History Timeline Audio", type: "Audio", category: "History", link: "#" },
  ];

  const getIcon = (type) => {
    switch(type) {
      case "PDF": return <FaFilePdf className="text-red-500 text-2xl" />;
      case "DOC": return <FaFileWord className="text-blue-500 text-2xl" />;
      case "Video": return <FaFileVideo className="text-purple-500 text-2xl" />;
      case "Audio": return <FaFileAudio className="text-green-500 text-2xl" />;
      default: return <FaFilePdf className="text-gray-500 text-2xl" />;
    }
  };

  return (
    <section id="materials" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Study Materials</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access high-quality resources to complement your study plan
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {materials.map((material) => (
            <div 
              key={material.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="p-6">
                <div className="flex items-start">
                  <div className="mr-4">
                    {getIcon(material.type)}
                  </div>
                  <div>
                    <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-2">
                      {material.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{material.title}</h3>
                    <p className="text-gray-500 flex items-center">
                      <span className="mr-2">Format:</span> 
                      <span className="font-medium">{material.type}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-6 py-4">
                <a 
                  href={material.link} 
                  className="inline-flex items-center text-blue-600 font-medium hover:text-blue-800"
                >
                  <FaDownload className="mr-2" />
                  Download Resource
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            View All Resources
          </button>
        </div>
      </div>
    </section>
  );
};

export default StudyMaterials;