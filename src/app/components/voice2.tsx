// components/VoiceInput.js
'use client';
import useSpeechRecognition from './useSpeechRecognition';

export default function VoiceInput2() {
  const { transcript, listening, startListening, stopListening, error } = useSpeechRecognition();

  return (
    <div style={{ padding: 20 }}>
      <h2>Dictation :  window.SpeechRecognition or window.webkitSpeechRecognition</h2>
      <p>Microphone: {listening ? 'on' : 'off'}</p>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button onClick={listening ? stopListening : startListening}>
        {listening ? 'Stop' : 'Start'} Listening
      </button>
      <p><strong>Transcript:</strong></p>
      <textarea rows={5} cols={50} value={transcript}/>
    </div>
  );
}
