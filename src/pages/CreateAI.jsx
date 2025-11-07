import React, { useState } from "react";
import "../styles.css";
import { useNavigate } from "react-router-dom";

export default function CreateAI() {
  const [name, setName] = useState("");
  const [tone, setTone] = useState("Friendly");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please name your AI before creating it!");
      return;
    }

    // Store data for chat screen
    localStorage.setItem("aiName", name);
    localStorage.setItem("aiTone", tone);

    // Navigate to chat page
    navigate("/chat");
  };

  return (
    <div className="create-ai-container">
      <div className="ai-orb"></div>

      <div className="create-ai-content">
        <h1 className="create-ai-title">Create Your AI</h1>
        <p className="create-ai-subtitle">Bring intelligence to life</p>

        <form className="create-ai-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="AI Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select value={tone} onChange={(e) => setTone(e.target.value)}>
            <option value="Friendly">Friendly</option>
            <option value="Professional">Professional</option>
            <option value="Creative">Creative</option>
            <option value="Analytical">Analytical</option>
            <option value="Emotional">Emotional</option>
            <option value="Funny">Funny</option>
          </select>

          <button type="submit">⚡ Create My AI</button>
        </form>
      </div>
    </div>
  );
}
