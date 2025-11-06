import React from "react";
import { useUser } from "../context/UserContext";

const LessonsPage = ({ onNavigate }) => {
  const subjects = ["Mathematics", "Science", "English", "Social Studies", "Hindi", "Computer Science"];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Available Lessons</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <div key={subject} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="font-bold text-gray-700 mb-2">{subject}</h2>
            <p className="text-gray-500 mb-4">Learn {subject.toLowerCase()} through interactive modules.</p>
            <button
              onClick={() => onNavigate("offline")}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              Start Lesson
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LessonsPage;
