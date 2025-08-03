'use client';
import React, { useEffect, useState } from 'react';
import { User, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp: string;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isUser, timestamp }) => {
  const [displayedText, setDisplayedText] = useState(isUser ? message : '');

  // Typing animation
  useEffect(() => {
    if (!isUser) {
      let index = 0;
      const interval = setInterval(() => {
        setDisplayedText((prev) => prev + message[index]);
        index++;
        if (index === message.length) clearInterval(interval);
      }, 15);
      return () => clearInterval(interval);
    }
  }, [message, isUser]);

  return (
    <motion.div
      className={`flex gap-3 mb-6 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
          isUser
            ? 'bg-gradient-to-br from-gray-600 to-gray-700'
            : 'bg-gradient-to-br from-cyan-500 to-blue-800 shadow-[0_0_20px_rgba(34,211,238,0.3)] animate-pulse'
        }`}
      >
        {isUser ? (
          <User className="w-5 h-5 text-gray-300" />
        ) : (
          <Bot className="w-5 h-5 text-cyan-100" />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`flex flex-col max-w-[70%] ${isUser ? 'items-end' : 'items-start'}`}>
        <motion.div
          className={`px-4 py-3 rounded-2xl border transition-all duration-300 hover:shadow-lg backdrop-blur-md relative overflow-hidden
            ${
              isUser
                ? 'bg-gray-800/60 border-gray-600/50 text-gray-100 rounded-br-md'
                : 'bg-blue-950/40 border-cyan-400/30 text-cyan-100 rounded-bl-md'
            }`}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 150 }}
        >
          {/* Scanlines effect (for bot only) */}
          {!isUser && (
            <div className="absolute inset-0 bg-[linear-gradient(transparent_90%,rgba(255,255,255,0.03)_95%)] bg-[length:100%_2px] animate-scanlines pointer-events-none" />
          )}
          <p className="text-sm leading-relaxed whitespace-pre-wrap z-10 relative">
            {isUser ? message : displayedText}
          </p>
        </motion.div>
        <span className="text-xs text-gray-500 mt-1 px-2">{timestamp}</span>
      </div>
    </motion.div>
  );
};
