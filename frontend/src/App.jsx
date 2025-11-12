import React, { useState } from "react";
import Recorder from "./components/Recorder";
import Result from "./components/Result";
import "./styles/App.css";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="App">
      <h1>🧠 Parkinson’s Voice Detection</h1>
      <p>Record your voice for 5 seconds and let AI analyze it.</p>
      <Recorder onResult={setResult} />
      <Result result={result} />
    </div>
  );
}

export default App;
