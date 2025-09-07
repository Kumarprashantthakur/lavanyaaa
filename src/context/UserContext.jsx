import React, { createContext, useState } from 'react';
import run from '../gemini';

export const DataContext = createContext();

function UserContext({ children }) {
  const [speaking, setSpeaking] = useState(false);
  const [prompt, setPrompt] = useState("Listening...");
  const [response, setResponse] = useState(false);

  // Text-to-speech function
  function speak(text) {
    window.speechSynthesis.cancel(); // Cancel any ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = 1;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.lang = "hi-GB"; // Hindi - UK accent (you can change it)
    window.speechSynthesis.speak(utterance);
  }

  // AI Response function
  async function aiResponse(promptText) {
    let text = await run(promptText);

    // Basic cleanup and personalization
    let newText = text
      .replace(/google/gi, "Prashant Singh")
      .replace(/\*\*/g, '')
      .replace(/\*/g, '');

    setPrompt(newText);
    speak(newText);
    setResponse(true);

    setTimeout(() => {
      setSpeaking(false);
    }, 5000);
  }

  // App mapping for voice commands
  const appLinks = {
    youtube: "https://www.youtube.com/",
    whatsapp: "https://web.whatsapp.com/",
    instagram: "https://www.instagram.com/",
    telegram: "https://web.telegram.org/",
    google: "https://www.google.com/",
    facebook: "https://www.facebook.com/",
    twitter: "https://www.twitter.com/",
  };

  // Process voice command
  function takeCommand(command) {
    for (let app in appLinks) {
      if (command.includes("open") && command.includes(app)) {
        window.open(appLinks[app], "_blank");
        const appName = app.charAt(0).toUpperCase() + app.slice(1);
        speak(`Opening ${appName}`);
        setPrompt(`Opening ${appName}...`);
        setTimeout(() => {
          setSpeaking(false);
        }, 5000);
        return;
      }
    }

    // Fallback to AI response
    aiResponse(command);
  }

  // Initialize speech recognition
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setPrompt(transcript);
    takeCommand(transcript.toLowerCase());
  };

  // Context value
  const value = {
    recognition,
    speak,
    speaking,
    setSpeaking,
    prompt,
    setPrompt,
    response,
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export default UserContext;
