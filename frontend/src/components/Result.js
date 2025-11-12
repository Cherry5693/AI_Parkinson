import React from "react";

function Result({ result }) {
  if (!result) return null;

  const { prediction, probability } = result;

  return (
    <div className="result-box">
      {prediction === 1 ? (
        <div className="danger">
          ⚠️ High Parkinson’s Risk Detected! (Score: {probability * 100}%)
        </div>
      ) : (
        <div className="safe">
          ✅ Healthy Voice Detected! (Confidence: {(1 - probability) * 100}%)
        </div>
      )}
    </div>
  );
}

export default Result;
