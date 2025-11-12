import React, { useState, useRef } from "react";

function Recorder({ onResult }) {
  const [recording, setRecording] = useState(false);
  const [status, setStatus] = useState("");
  const mediaRecorderRef = useRef(null);
  const chunks = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      mediaRecorderRef.current.start();
      setRecording(true);
      setStatus("Recording... 🎙️");

      mediaRecorderRef.current.ondataavailable = (e) => {
        chunks.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks.current, { type: "audio/wav" });
        chunks.current = [];
        uploadAudio(blob);
      };

      setTimeout(() => stopRecording(), 5000);
    } catch (err) {
      console.error(err);
      setStatus("Microphone access denied.");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setRecording(false);
    setStatus("Analyzing...");
  };

  const uploadAudio = async (blob) => {
    const formData = new FormData();
    formData.append("file", blob, "voice.wav");

    const res = await fetch("http://localhost:5000/predict", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    onResult(data);
    setStatus("Done ✅");
  };

  return (
    <div className="recorder">
      <button onClick={startRecording} disabled={recording}>
        {recording ? "Recording..." : "🎤 Start Recording"}
      </button>
      <p>{status}</p>
    </div>
  );
}

export default Recorder;
