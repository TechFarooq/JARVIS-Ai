export class SpeechService {
  private synthesis: SpeechSynthesis;
  private recognition: SpeechRecognition | webkitSpeechRecognition | null;

  constructor() {
    this.synthesis = window.speechSynthesis;
    
    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    this.recognition = SpeechRecognition ? new SpeechRecognition() : null;
    
    if (this.recognition) {
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = 'en-US';
    }
  }

  speak(text: string, options: { rate?: number; pitch?: number; volume?: number } = {}) {
    if (!this.synthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 0.8;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 1;

    // Use a deeper, more robotic voice if available
    const voices = this.synthesis.getVoices();
    const jarvisVoice = voices.find(voice => 
      voice.name.includes('Google UK English Male') || 
      voice.name.includes('Microsoft David') ||
      voice.name.includes('Alex')
    );
    
    if (jarvisVoice) {
      utterance.voice = jarvisVoice;
    }

    this.synthesis.speak(utterance);
  }

  startListening(onResult: (transcript: string) => void, onError?: (error: string) => void) {
    if (!this.recognition) {
      onError?.('Speech recognition not supported');
      return;
    }

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    this.recognition.onerror = (event) => {
      onError?.(event.error);
    };

    this.recognition.start();
  }

  stopListening() {
    if (this.recognition) {
      this.recognition.stop();
    }
  }

  stop() {
    this.synthesis.cancel();
  }
}

export const speechService = new SpeechService();