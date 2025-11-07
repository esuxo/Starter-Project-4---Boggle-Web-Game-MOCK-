import React from "react";
import "./Board.css";

export default function Board({ board }) {
  return (
    <div className="Board-div">
      <div
        className="grid"
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${board.length || 3}, 70px)`,
          gap: 10,
          justifyContent: "center",
        }}
      >
        {board.flatMap((row, r) =>
          row.map((ch, c) => (
            <div className="tile" key={`${r}-${c}`}>
              {ch}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
