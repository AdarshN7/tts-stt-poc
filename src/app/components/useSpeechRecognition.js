'use client'
import { useEffect, useState } from 'react';

const useSpeechRecognition = () => {
  const [transcript, setTranscript] = useState('');
  const [listening, setListening] = useState(false);
  const [error, setError] = useState(null);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Speech recognition not supported');
      return;
    }

    const recog = new SpeechRecognition();
    recog.continuous = false;
    recog.interimResults = true;
    recog.lang = 'en-US';

    recog.onstart = () => setListening(true);
    recog.onend = () => setListening(false);
    recog.onerror = (e) => setError(e.error);
    recog.onresult = (e) => {
      const text = Array.from(e.results)
        .map((result) => result[0].transcript)
        .join('');
      setTranscript(text);
    };

    setRecognition(recog);
  }, []);

  const startListening = () => {
    if (recognition) {
      setTranscript('');
      recognition.start();
    }
  };

  const stopListening = () => {
    recognition?.stop();
  };

  return { transcript, listening, startListening, stopListening, error };
};

export default useSpeechRecognition;
