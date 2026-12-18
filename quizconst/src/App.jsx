import { use, useState } from "react";
import flashcards from "./data";

import "./App.css";

function App() {
  function handleOptions(option) {
    option === currentCard.back ? setScore(score + 1) : null;
    setCardIndex(Math.floor(Math.random() * flashcards.length));
  }
  const [cardIndex, setCardIndex] = useState(0);
  const currentCard = flashcards[cardIndex];
  const [score, setScore] = useState(0);
  return (
    <main className="App">
      <header>
        <h1>Quiz</h1>
        <span>
          Score <strong>{score}</strong>
        </span>
      </header>
      <div className="flashcard">
        <h2>{currentCard.front}</h2>
      </div>
      <div className="answers">
        {currentCard.options.map((option) => (
          <button onClick={() => handleOptions(option)}>{option}</button>
        ))}
      </div>
      <p className="game-hint">reset</p>
    </main>
  );
}

export default App;
