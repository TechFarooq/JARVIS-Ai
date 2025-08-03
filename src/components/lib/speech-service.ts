class SpeechService {
  private synthesis: SpeechSynthesis;

  constructor() {
    this.synthesis = window.speechSynthesis;
  }

  speak(text: string, options: { rate?: number; pitch?: number; volume?: number } = {}) {
    if (!this.synthesis) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate ?? 0.9;
    utterance.pitch = options.pitch ?? 1;
    utterance.volume = options.volume ?? 1;

    const voices = this.synthesis.getVoices();
    const jarvisVoice = voices.find((voice) =>
      voice.name.includes('Google UK English Male') ||
      voice.name.includes('Microsoft David') ||
      voice.name.includes('Alex')
    );

    if (jarvisVoice) {
      utterance.voice = jarvisVoice;
    }

    this.synthesis.speak(utterance);
  }

  stop() {
    this.synthesis.cancel();
  }
}

export const speechService = new SpeechService();
