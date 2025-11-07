import React from "react";
import "./FoundSolutions.css";

export default function FoundSolutions({ title, words = [], showCount = false }) {
  return (
    <div className="Found-solutions-list">
      <h4>
        {title}
        {showCount ? `: ${words.length}` : ""}
      </h4>
      {words.length ? (
        <ul>
          {words.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : (
        <p style={{ opacity: 0.7 }}>None yet.</p>
      )}
    </div>
  );
}
