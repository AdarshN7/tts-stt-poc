'use client';

import { useEffect, useState } from 'react';
import { TextField, Button, Stack } from '@mui/material';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';

export default function TextToSpeechDemo() {
  const [text, setText] = useState('');
  useEffect(()=>{

      setText('Hello and welcome! This is a text to speech demo using Material UI in a Next.js project. You can type any message in the text box, and when you press the speak button, your browser will read it out loud. This feature works in most modern browsers and can help with accessibility, productivity, and hands-free interaction.')
  },[])
  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text || 'Please enter some text');
      utterance.lang = 'en-US'; // change to 'hi-IN' for Hindi, 'en-GB' for UK English, etc.
      utterance.rate = 1; // 0.5 = slow, 1 = normal, 1.5 = fast
      utterance.pitch = 1; // 0 = low, 2 = high
      window.speechSynthesis.speak(utterance);
    } else {
      alert('❌ Your browser does not support Text-to-Speech');
    }
  };

  return (
    <Stack spacing={2} sx={{ width: 500, mx: 'auto', mt: 5 }}>
      <h2>TextToSpeech : SpeechSynthesisUtterance</h2>

      <TextField
        label="Enter text to read aloud"
        multiline
        rows={3}
        value={text}
        onChange={(e) => setText(e.target.value)}
        variant="outlined"
        fullWidth
      />
      <Button
        variant="contained"
        startIcon={<VolumeUpIcon />}
        onClick={handleSpeak}
      >
        Speak
      </Button>
    </Stack>
  );
}
