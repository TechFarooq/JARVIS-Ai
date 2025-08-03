import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceInputProps {
  onVoiceInput: (text: string) => void;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onVoiceInput }) => {
  const [isListening, setIsListening] = useState(false);
const sampleInputs = [
  "jarvis",
  "what's my schedule for today",
  "what's the weather like in chennai",
  "turn on focus mode for the next 30 minutes",
  "summarize my last meeting notes",
  "tell me a motivational quote",
  "open my task list for the week",
  "draft an email to my manager",
  "what's the latest update on project orion",
];

const [currentSampleIndex, setCurrentSampleIndex] = useState(0);

const handleVoiceToggle = () => {
  setIsListening(!isListening);

  if (!isListening) {
    const nextInput = sampleInputs[currentSampleIndex];

    setTimeout(() => {
      onVoiceInput(nextInput);
      setIsListening(false);

      // Move to the next sample, or loop back to start
      setCurrentSampleIndex((prevIndex) => (prevIndex + 1) % sampleInputs.length);
    }, 2000);
  }
};

  return (
    <button
      onClick={handleVoiceToggle}
      className={`relative p-3 rounded-full transition-all duration-300 ${
        isListening
          ? 'bg-red-600 shadow-[0_0_30px_rgba(239,68,68,0.5)] scale-110'
          : 'bg-gray-800 hover:bg-gray-700 hover:shadow-[0_0_20px_rgba(239,68,68,0.3)]'
      } border border-gray-600 hover:border-red-500/50`}
    >
      {isListening ? (
        <MicOff className="w-5 h-5 text-white animate-pulse" />
      ) : (
        <Mic className="w-5 h-5 text-gray-300" />
      )}

      {isListening && (
        <div className="absolute inset-0 rounded-full border-2 border-red-400 animate-ping opacity-30" />
      )}
    </button>
  );
};
