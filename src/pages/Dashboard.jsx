import React from "react";
import { useUser } from "../context/UserContext";
import { Trophy, Award, Target, TrendingUp } from "lucide-react";

const Dashboard = ({ onNavigate }) => {
  const { user, points, badges, weeklyGoal } = useUser();
  const percentage = (weeklyGoal.completed / weeklyGoal.total) * 100;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, {user?.name || "Student"}
        </h1>
        <button
          onClick={() => onNavigate("lessons")}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700"
        >
          View Lessons
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <Trophy className="text-yellow-500 mb-2" />
          <h3 className="font-semibold text-gray-700">Total Points</h3>
          <p className="text-3xl font-bold text-gray-900">{points}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <Award className="text-blue-500 mb-2" />
          <h3 className="font-semibold text-gray-700">Badges Earned</h3>
          <p className="text-3xl font-bold text-gray-900">{badges}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          <Target className="text-green-500 mb-2" />
          <h3 className="font-semibold text-gray-700">Weekly Goal</h3>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
            <div
              className="bg-green-500 h-3 rounded-full"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-500 mt-1">
            {weeklyGoal.completed}/{weeklyGoal.total} completed
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => onNavigate("progress")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
        >
          Track Progress <TrendingUp className="inline ml-2" size={18} />
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
