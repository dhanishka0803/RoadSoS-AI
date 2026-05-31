import React, { useState, useRef, useCallback } from "react";
import { Mic, MicOff, Square } from "lucide-react";
import toast from "react-hot-toast";

export default function VoiceInput({ onTranscript, disabled = false }) {
  const [isRecording, setIsRecording] = useState(false);
  const [isSupported] = useState(
    () => "webkitSpeechRecognition" in window || "SpeechRecognition" in window
  );
  const recognitionRef = useRef(null);

  const startRecording = useCallback(() => {
    if (!isSupported) {
      toast.error("Voice input is not supported in this browser. Try Chrome.");
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-IN";

    recognition.onstart = () => setIsRecording(true);

    recognition.onresult = (event) => {
      let finalTranscript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }
      if (finalTranscript) onTranscript(finalTranscript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      toast.error("Voice recognition error. Please try again.");
      setIsRecording(false);
    };

    recognition.onend = () => setIsRecording(false);

    recognitionRef.current = recognition;
    recognition.start();
    toast.success("Listening... Speak now");
  }, [isSupported, onTranscript]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
    setIsRecording(false);
  }, []);

  if (!isSupported) {
    return (
      <button
        disabled
        className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-slate-500 rounded-lg text-sm cursor-not-allowed"
        title="Voice input not supported in this browser"
      >
        <MicOff className="w-4 h-4" />
        Voice N/A
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      {isRecording ? (
        <button
          onClick={stopRecording}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium transition-colors"
          aria-label="Stop recording"
        >
          <Square className="w-4 h-4" />
          Stop Recording
          {/* Voice wave animation */}
          <div className="flex items-center gap-0.5 ml-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="voice-bar w-1 bg-white rounded-full"
                style={{ height: "16px" }}
              />
            ))}
          </div>
        </button>
      ) : (
        <button
          onClick={startRecording}
          disabled={disabled}
          className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Start voice input"
        >
          <Mic className="w-4 h-4 text-red-400" />
          Voice Input
        </button>
      )}
    </div>
  );
}
