// src/App.jsx
import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import StudyMaterials from './components/StudyMaterials.jsx';
import TimetableGenerator from './components/TimetableGenerator.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [timetableData, setTimetableData] = useState([]);
  
  const generateTimetable = (data) => {
    // AI-based timetable generation logic
    const subjects = data.subjects.split(',').map(subject => subject.trim());
    const backlogs = parseInt(data.backlogs) || 0;
    const totalHours = parseInt(data.hours) || 1;
    
    // Calculate base hours per subject
    const baseHours = totalHours / subjects.length;
    
    // Create timetable with priority to backlog subjects
    const timetable = subjects.map((subject, index) => {
      // Give backlog subjects 30% more time
      const isBacklog = index < backlogs;
      const hours = isBacklog ? baseHours * 1.3 : baseHours;
      
      return {
        subject,
        hours: hours.toFixed(1),
        isBacklog
      };
    });
    
    // Distribute remaining hours to backlog subjects
    const totalAssignedHours = timetable.reduce((sum, item) => sum + parseFloat(item.hours), 0);
    const remainingHours = totalHours - totalAssignedHours;
    
    if (remainingHours > 0 && backlogs > 0) {
      const backlogHours = remainingHours / backlogs;
      timetable.forEach((item, index) => {
        if (index < backlogs) {
          item.hours = (parseFloat(item.hours) + backlogHours).toFixed(1);
        }
      });
    }
    
    setTimetableData(timetable);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navbar />
      <Hero />
      <Features />
      <StudyMaterials />
      <TimetableGenerator generateTimetable={generateTimetable} timetableData={timetableData} />
      <HowItWorks />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;