import React from "react";
import { GraduationCap, Globe, BookOpen, Award, Zap, ChevronRight } from "lucide-react";

const LandingPage = ({ onNavigate }) => (
  <div className="bg-gradient-to-br from-blue-50 to-blue-100 min-h-screen flex flex-col items-center justify-center text-center p-8">
    <div className="max-w-2xl">
      <GraduationCap className="mx-auto mb-6 text-blue-600" size={64} />
      <h1 className="text-5xl font-bold mb-4 text-gray-800">Welcome to eLearnPro</h1>
      <p className="text-gray-600 mb-8 text-lg">
        Empowering students and educators with next-generation digital learning tools — anytime, anywhere.
      </p>
      <button
        onClick={() => onNavigate("login")}
        className="bg-blue-600 text-white px-6 py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-blue-700 mx-auto"
      >
        Get Started <ChevronRight size={18} />
      </button>
    </div>
  </div>
);

export default LandingPage;
