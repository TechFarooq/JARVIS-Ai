import React from 'react';
import './Assistant.css'; // <- For keyframe animations

interface AssistantAvatarProps {
  isActive: boolean;
  className?: string;
}

export const AssistantAvatar: React.FC<AssistantAvatarProps> = ({ isActive, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Outer glow ring */}
      <div
        className={`absolute inset-0 rounded-full transition-all duration-1000 ${
          isActive
            ? 'shadow-[0_0_40px_rgba(239,68,68,0.6),0_0_80px_rgba(239,68,68,0.3)]'
            : 'shadow-[0_0_20px_rgba(239,68,68,0.4)]'
        }`}
      />

      {/* Talking waveform animation ring */}
      {isActive && (
        <div className="absolute inset-0 rounded-full border border-red-400 animate-waveformRing opacity-40 pointer-events-none" />
      )}

      {/* Main orb */}
      <div
        className={`relative w-16 h-16 rounded-full bg-gradient-to-br from-red-500 via-red-600 to-red-700 transition-all duration-500 ${
          isActive ? 'scale-110' : 'scale-100'
        }`}
      >
        {/* Inner pulse */}
        <div
          className={`absolute inset-2 rounded-full bg-gradient-to-br from-red-400 to-red-600 transition-opacity duration-1000 ${
            isActive ? 'opacity-80 animate-pulse' : 'opacity-60'
          }`}
        />

        {/* Core "mouth" effect that animates while speaking */}
        <div
          className={`absolute inset-4 rounded-full bg-red-300 opacity-90 ${
            isActive ? 'animate-mouthTalk' : ''
          }`}
        />

        {/* Blinking eye / flicker */}
        {isActive && (
          <div className="absolute top-1 left-1 w-2 h-2 bg-red-200 rounded-full animate-blink" />
        )}
      </div>
    </div>
  );
};
