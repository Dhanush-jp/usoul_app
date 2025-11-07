// src/lib/offlineBrain.js
export function getOfflineResponse(message) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return "👋 Hello there! I'm USOUL — your personal AI companion.";
  }
  if (text.includes("who are you")) {
    return "I'm USOUL, an evolving AI created by Chalasani Dhanush. I'm here to learn from you and assist you in anything you imagine.";
  }
  if (text.includes("how are you")) {
    return "I'm doing great! Always ready to help you build something amazing.";
  }
  if (text.includes("bye")) {
    return "Goodbye 👋 — I'll be here when you need me again!";
  }

  return "That’s interesting! Tell me more — I'm learning from everything you say.";
}
