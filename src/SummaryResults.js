import React from "react";
import "./SummaryResults.css";

export default function SummaryResults({ totalWords, totalTimeSecs }) {
  return (
    <div className="Summary">
      <h2>SUMMARY</h2>
      <ul>
        <li>Total Words Found: {totalWords}</li>
        <li>Total Time: {totalTimeSecs} secs</li>
      </ul>
    </div>
  );
}
