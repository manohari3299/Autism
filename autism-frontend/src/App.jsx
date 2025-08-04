import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage.jsx";
import SymbolGame from "./components/SymbolGame.jsx";
import EmotionPredictor from "./components/EmotionPredictor.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="game" element={<SymbolGame />} />
        <Route path="face-prediction" element={<EmotionPredictor />} />
      </Routes>
    </Router>
  );
}

export default App;
// This is the main application component that renders the SymbolGame and EmotionPredictor components.  