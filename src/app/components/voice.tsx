'use client';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

export default function VoiceInput() {
  const {
    transcript,
    finalTranscript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition
  } = useSpeechRecognition();

  if (!browserSupportsSpeechRecognition) {
    return <span>Your browser does not support speech recognition.</span>;
  }

  return (
    <div style={{ textAlign: 'center', padding: 20 }}>
      <h2>Dictation : react-speech-recognition </h2>
      <p>Microphone: {listening ? 'on' : 'off'}</p>

      <button onClick={() => SpeechRecognition.startListening({ continuous: true })}>
        Start
      </button>
      <button onClick={SpeechRecognition.stopListening}>Stop</button>
      <button onClick={resetTranscript}>Reset</button>
<p><strong>Transcript:</strong></p>
      <textarea rows={5} cols={50} value={transcript}/>
    </div>
  );
}
