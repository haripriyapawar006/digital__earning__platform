import React from "react";
import { useUser } from "../context/UserContext";

const ProgressPage = ({ onNavigate }) => {
  const { progress } = useUser();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Progress</h1>
      <div className="space-y-4">
        {Object.entries(progress).map(([subject, value]) => (
          <div key={subject}>
            <div className="flex justify-between">
              <h3 className="font-semibold text-gray-700">{subject}</h3>
              <span className="text-gray-500">{value}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full"
                style={{ width: `${value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 text-center">
        <button
          onClick={() => onNavigate("dashboard")}
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ProgressPage;
