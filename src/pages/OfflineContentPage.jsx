import React from "react";
import { useUser } from "../context/UserContext";

const OfflineContentPage = ({ onNavigate }) => {
  const { downloadedContent } = useUser();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Offline Content</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {downloadedContent.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold text-gray-700">{item.title}</h2>
            <p className="text-gray-500">{item.subject}</p>
            <p className="text-sm text-gray-400 mt-2">
              {item.type === "video" ? item.duration : item.size}
            </p>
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

export default OfflineContentPage;
