import React, { useEffect } from "react";
import "../styles.css";
import { useNavigate } from "react-router-dom";

export default function Intro() {
  const navigate = useNavigate();

  useEffect(() => {
    // Run 3s intro, then fade out
    const timer = setTimeout(() => {
      const intro = document.querySelector(".intro-container");
      if (intro) intro.classList.add("fade-out");
      setTimeout(() => navigate("/create"), 1200); // after fade animation
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="intro-container">
      <div className="intro-orb"></div>
      <div className="intro-content">
        <h1 className="intro-title">USOUL</h1>
        <p className="intro-tagline">Bringing Intelligence to Life</p>
      </div>
    </div>
  );
}
