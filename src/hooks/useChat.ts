import { useState, useCallback } from 'react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const addMessage = useCallback((text: string, isUser: boolean = true) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isUser,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, message]);
    return message;
  }, []);

  const simulateTyping = useCallback((duration: number = 1500) => {
    setIsTyping(true);
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setIsTyping(false);
        resolve();
      }, duration);
    });
  }, []);

  const getAIResponse = (input: string): string => {
    const normalized = input.toLowerCase();

    if (normalized.includes("schedule")) {
      return "You have a team sync at 10 AM, a project review at 1 PM, and a client call at 4 PM.";
    }
    if (normalized.includes("remind me to call mom")) {
      return "Reminder set. I will notify you at 5 PM to call your mother.";
    }
    if (normalized.includes("weather") && normalized.includes("mumbai")) {
      return "Currently in Mumbai: 31°C, partly cloudy with a slight chance of rain in the evening.";
    }
    if (normalized.includes("workout playlist")) {
      return "Initiating your workout playlist. Let's keep the energy high.";
    }
    if (normalized.includes("focus mode")) {
      return "Focus mode activated. Notifications silenced for 30 minutes.";
    }
    if (normalized.includes("meeting notes")) {
      return "Summary: Q3 goals discussed, timelines aligned, and tasks delegated.";
    }
    if (normalized.includes("motivational quote")) {
      return "‘Success is not final, failure is not fatal: It is the courage to continue that counts.’ — Winston Churchill.";
    }
    if (normalized.includes("task list")) {
      return "You have 12 tasks this week, 4 of which are high priority.";
    }
    if (normalized.includes("draft an email")) {
      return "Certainly. What would you like the subject and body to say?";
    }
    if (normalized.includes("project orion")) {
      return "Project Orion is in Phase 3. The prototype passed QA. Two blockers remain.";
    }

    // Default fallback response
    return "I understand your request, sir. Let me process that information.";
  };

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim()) return;

      // Add user's message
      addMessage(text, true);

      // Simulate AI thinking
      await simulateTyping();

      // Generate AI response
      const aiResponse = getAIResponse(text);
      console.log("AI Response:", aiResponse); // Debug log

      addMessage(aiResponse, false);
    },
    [addMessage, simulateTyping]
  );

  return {
    messages,
    isTyping,
    sendMessage,
    addMessage,
  };
};
