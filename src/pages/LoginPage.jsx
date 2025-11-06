import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import { GraduationCap } from "lucide-react";

const LoginPage = ({ onNavigate }) => {
  const { setUser } = useUser();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setUser({ name: "John Doe", email });
    onNavigate("dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl shadow-md w-96 space-y-4"
      >
        <div className="flex flex-col items-center mb-4">
          <GraduationCap size={48} className="text-blue-600 mb-2" />
          <h2 className="text-2xl font-bold text-blue-700">Login to eLearnPro</h2>
        </div>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border rounded-md p-3"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border rounded-md p-3"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-md font-medium hover:bg-blue-700">
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
