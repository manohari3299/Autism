import React, { useEffect, useState } from "react";
import { fetchSymbols } from "../api/symbolApi";
import "./SymbolGame.css";

const SymbolGame = () => {
  const [symbols, setSymbols] = useState([]);
  const [target, setTarget] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState(""); // success or error
  const [draggedSymbol, setDraggedSymbol] = useState(null);
  const [previousTargetId, setPreviousTargetId] = useState(null);

  useEffect(() => {
    loadGame();
  }, []);

  const loadGame = async () => {
    const res = await fetchSymbols();
    setSymbols(res.data);

    // Pick a random target different from previous
    let random;
    do {
      random = res.data[Math.floor(Math.random() * res.data.length)];
    } while (random._id === previousTargetId && res.data.length > 1);

    setTarget(random);
    setPreviousTargetId(random._id);
    setFeedback("");
    setFeedbackType("");
  };

  const handleDragStart = (symbol) => {
    setDraggedSymbol(symbol);
  };

  const speak = (text, pitch = 1, rate = 1) => {
    const msg = new SpeechSynthesisUtterance(text);
    msg.pitch = pitch;
    msg.rate = rate;
    window.speechSynthesis.speak(msg);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (!draggedSymbol) return;

    if (draggedSymbol.label === target.label) {
      setFeedback("✅ Great job!");
      setFeedbackType("success");
      speak("Great job!", 1.2, 1.1);
      setTimeout(() => {
        loadGame();
      }, 2000);
    } else {
      setFeedback("❌ Try again");
      setFeedbackType("error");
      speak("Try again", 0.8, 0.9);
    }
    setDraggedSymbol(null);
  };

  const allowDrop = (e) => {
    e.preventDefault();
  };

  return (
    <div className="symbol-game-container">
      <h2>🎮 Drag the correct symbol to the target box!</h2>
      <div className="symbols-container">
        {symbols.map((sym) => {
          console.log("Symbol image URL:", sym.imageUrl);
          return (
            <img
              key={sym._id}
              src={`http://localhost:5000/${sym.imageUrl}`}
              alt={sym.label}
              className="symbol-image"
              draggable
              onDragStart={() => handleDragStart(sym)}
              onError={(e) => {
                console.log("Image load error for URL:", e.target.src);
                e.target.src = "http://localhost:5000/uploads/default.png"; // fallback image
              }}
            />
          );
        })}
      </div>
      <div
        className="target-box"
        onDrop={handleDrop}
        onDragOver={allowDrop}
      >
        {target ? (
          <p>Drop the symbol for: <strong>{target.label}</strong></p>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <h3 className={`feedback ${feedbackType}`}>{feedback}</h3>
    </div>
  );
};

export default SymbolGame;
