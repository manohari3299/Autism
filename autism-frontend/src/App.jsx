import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./components/HomePage.jsx";
import SymbolGame from "./components/SymbolGame.jsx";
import EmotionPredictor from "./components/EmotionPredictor.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="game" element={<SymbolGame />} />
          <Route path="face-prediction" element={<EmotionPredictor />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
// This is the main application component that renders the SymbolGame and EmotionPredictor components.  