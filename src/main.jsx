import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Intro from "./pages/Intro";
import CreateAI from "./pages/CreateAI";
import Chat from "./pages/Chat";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Redirect root to intro */}
        <Route path="/" element={<Intro />} />

        {/* Step 2: Create AI */}
        <Route path="/create" element={<CreateAI />} />

        {/* Step 3: Chat */}
        <Route path="/chat" element={<Chat />} />

        {/* Any unknown route → go to intro */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
