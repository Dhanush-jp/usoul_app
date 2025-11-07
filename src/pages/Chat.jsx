import React, { useState, useRef, useEffect } from "react";
import "../styles.css";
import { getOfflineResponse } from "../lib/offlineBrain";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo(0, chatRef.current.scrollHeight);
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages([...messages, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = getOfflineResponse(userMsg.content);
      const aiMsg = { role: "ai", content: aiResponse };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">USOUL</div>

      <div className="chat-box" ref={chatRef}>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-msg ${msg.role === "user" ? "user-msg" : "ai-msg"}`}
          >
            {msg.content}
          </div>
        ))}
        {isTyping && <div className="typing">USOUL is thinking...</div>}
      </div>

      <div className="input-bar">
        <input
          type="text"
          value={input}
          placeholder="Ask anything..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
