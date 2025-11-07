import React, { useEffect, useRef, useState } from "react";
import ToggleGameState from "./ToggleGameState";
import Board from "./Board";
import GuessInput from "./GuessInput";
import FoundSolutions from "./FoundSolutions";
import SummaryResults from "./SummaryResults";
import "./App.css";

// random letter (simple English-ish distribution)
function rngLetter() {
  const letters =
    "EEEEEEEEEEEEAAAAAAAIIIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ";
  const ch = letters[Math.floor(Math.random() * letters.length)];
  return ch === "Q" ? "Qu" : ch;
}
function generateBoard(n) {
  return Array.from({ length: n }, () => Array.from({ length: n }, rngLetter));
}

export default function App() {
  const [gameState, setGameState] = useState("idle"); // idle | playing | stopped
  const [size, setSize] = useState(3);
  const [board, setBoard] = useState([]);
  const [found, setFound] = useState([]); // user’s guesses
  const [message, setMessage] = useState(""); // feedback like duplicate, etc.
  const [secondsLeft, setSecondsLeft] = useState(60); // 60 sec default
  const timerRef = useRef(null);

  function startGame() {
    setBoard(generateBoard(size));
    setFound([]);
    setMessage("");
    setSecondsLeft(60);
    setGameState("playing");
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          stopGame();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  }

  function stopGame() {
    clearInterval(timerRef.current);
    setGameState("stopped");
  }

  function resetGame() {
    clearInterval(timerRef.current);
    setGameState("idle");
    setFound([]);
    setMessage("");
    setBoard([]);
    setSecondsLeft(60);
  }

  function handleSizeChange(next) {
    setSize(next);
  }

  // Called by GuessInput when user presses Enter or clicks submit
  function handleGuessSubmit(rawGuess) {
    if (gameState !== "playing") {
      setMessage("Press START to begin.");
      return;
    }
    const guess = (rawGuess || "").trim().toLowerCase();
    if (!guess) return;
    if (found.includes(guess)) {
      setMessage(`Already found: ${guess}`);
      return;
    }
    // For now we accept any text as a “found word”. Later you can validate
    // against the generated board and a dictionary.
    setFound((prev) => {
      const next = [...prev, guess];
      next.sort((a, b) => (b.length - a.length) || a.localeCompare(b));
      return next;
    });
    setMessage(`Added: ${guess}`);
  }

  // cleanup timer if component unmounts
  useEffect(() => () => clearInterval(timerRef.current), []);

  const timeUsed = 60 - secondsLeft;

  return (
    <div className="App" style={{ paddingBottom: 40 }}>
      <h1 style={{ textAlign: "center" }}>Boggle (Interactive – Milestone 1)</h1>

      <ToggleGameState
        gameState={gameState}
        size={size}
        onSizeChange={handleSizeChange}
        onStart={startGame}
        onStop={stopGame}
        onReset={resetGame}
        secondsLeft={secondsLeft}
      />

      {/* Board is hidden until Start */}
      <div style={{ marginTop: 24 }}>
        {gameState === "idle" ? (
          <p style={{ textAlign: "center", opacity: 0.7 }}>
            Click <b>START</b> to reveal the board.
          </p>
        ) : (
          <Board board={board} />
        )}
      </div>

      {/* Guess box + status */}
      <div style={{ marginTop: 24 }}>
        <GuessInput
          disabled={gameState !== "playing"}
          onSubmitGuess={handleGuessSubmit}
        />
        {message && (
          <p style={{ marginTop: 8 }} aria-live="polite">
            {message}
          </p>
        )}
      </div>

      {/* Running list of words found */}
      <div style={{ marginTop: 24 }}>
        <FoundSolutions
          title="Found words"
          words={found}
          showCount
        />
      </div>

      {/* After STOP, show summary (time & totals). Remaining words can come later. */}
      {gameState === "stopped" && (
        <div style={{ marginTop: 24 }}>
          <SummaryResults totalWords={found.length} totalTimeSecs={timeUsed} />
          <FoundSolutions title="Missing words" words={[]} showCount />
        </div>
      )}
    </div>
  );
}
