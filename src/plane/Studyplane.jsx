import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaClock, FaBook, FaTasks } from "react-icons/fa";
import "./StudyPlanApp.css";

const StudyPlanApp = () => {
  const [studyPlan, setStudyPlan] = useState(null);
  const [formData, setFormData] = useState({ cgpa: "", backlogs: "", time: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generatePlan = () => {
    if (!formData.cgpa || !formData.backlogs || !formData.time) {
      alert("Please fill all fields");
      return;
    }
    
    const totalHours = parseInt(formData.time, 10);
    const backlogHours = formData.backlogs > 0 ? totalHours * 0.6 : totalHours * 0.4;
    const revisionHours = totalHours * 0.2;
    const regularSubjectsHours = totalHours - (backlogHours + revisionHours);

    const plan = {
      priority: formData.backlogs > 0 ? "Focus on backlog subjects first" : "Balanced study approach",
      schedule: [
        { time: "9:00 AM - 11:00 AM", task: "Backlog Subject Study" },
        { time: "11:00 AM - 11:30 AM", task: "Break" },
        { time: "11:30 AM - 1:30 PM", task: "Regular Subjects Study" },
        { time: "1:30 PM - 2:30 PM", task: "Lunch & Rest" },
        { time: "2:30 PM - 4:30 PM", task: "Backlog Subject Study" },
        { time: "4:30 PM - 5:00 PM", task: "Break" },
        { time: "5:00 PM - 6:30 PM", task: "Revision & Practice" },
        { time: "7:00 PM - 8:00 PM", task: "Light Reading / Videos" }
      ],
      resources: "Use notes, videos, and practice questions for better preparation."
    };
    
    setStudyPlan(plan);
  };

  return (
    <div className="container">
      {/* Hero Section */}
      <motion.div className="hero-section" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }}>
        <h1>Ace Your Exams with a Smart Study Plan!</h1>
        <p>Personalized study plans based on your CGPA, backlogs, and available time.</p>
      </motion.div>

      {/* Form Section */}
      <motion.div className="form-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2>Enter Your Details</h2>
        <input type="number" name="cgpa" placeholder="CGPA" onChange={handleChange} />
        <input type="number" name="backlogs" placeholder="Backlogs" onChange={handleChange} />
        <input type="number" name="time" placeholder="Available Study Hours" onChange={handleChange} />
        <button onClick={generatePlan}>Generate Study Plan</button>
      </motion.div>

      {/* Study Plan Section */}
      {studyPlan && (
        <motion.div className="study-plan" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2>Your Study Plan</h2>
          <p><FaBook /> {studyPlan.priority}</p>
          <h3>Daily Schedule</h3>
          <ul>
            {studyPlan.schedule.map((item, index) => (
              <li key={index}><FaClock /> {item.time}: {item.task}</li>
            ))}
          </ul>
          <p><FaTasks /> {studyPlan.resources}</p>
        </motion.div>
      )}
    </div>
  );
};

export default StudyPlanApp;