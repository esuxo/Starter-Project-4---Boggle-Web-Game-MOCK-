import React, { useRef } from "react";
import "./GuessInput.css";

export default function GuessInput({ disabled, onSubmitGuess }) {
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    const v = inputRef.current?.value || "";
    onSubmitGuess(v);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <form className="Guess-input" onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
      <input
        ref={inputRef}
        type="text"
        placeholder={disabled ? "Press START to begin" : "type a word…"}
        disabled={disabled}
        autoComplete="off"
        style={{ flex: 1, padding: "8px 12px", borderRadius: 8, border: "1px solid #d1d5db" }}
      />
      <button className="btn" disabled={disabled}>Submit</button>
    </form>
  );
}
