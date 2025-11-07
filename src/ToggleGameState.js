import React from "react";
import "./ToggleGameState.css";

export default function ToggleGameState({
  gameState,
  size,
  onSizeChange,
  onStart,
  onStop,
  onReset,
  secondsLeft,
}) {
  const button =
    gameState === "playing" ? (
      <button className="btn" onClick={onStop}>End Game</button>
    ) : (
      <button className="btn" onClick={onStart}>
        {gameState === "stopped" ? "Play Again" : "START"}
      </button>
    );

  return (
    <div className="Toggle-game-state" style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
      {button}

      <div className="Input-select-size" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <label htmlFor="sizemenu">Grid Size</label>
        <select
          id="sizemenu"
          value={size}
          onChange={(e) => onSizeChange(parseInt(e.target.value))}
          disabled={gameState === "playing"}
        >
          {[3,4,5,6,7,8,9,10].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
        <div className="help">Set Grid Size</div>
      </div>

      <button className="btn" onClick={onReset}>Reset</button>

      <div className="pill">
        Time left: <b>{Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}</b>
      </div>
    </div>
  );
}
