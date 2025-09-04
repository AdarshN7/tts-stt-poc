'use client';

import { Button, Typography, Container, Box, Fade, Stack } from '@mui/material';
import { useRouter } from 'next/navigation';
import Background from './components/Background';
import Navbar from './components/Navbar';
import VoiceInput from './components/voice';
import { VoiceChat } from '@mui/icons-material';
import VoiceInput2 from './components/voice2';
import TextToSpeechDemo from './components/speach';

export default function Home() {
  const router = useRouter();

  return (
    <Background>
      {/* <Navbar /> */}
      <Container>
        <Fade in timeout={1000}>
          <Box 
            sx={{ 
              // mt: 16,
              textAlign: 'center',
              // color: 'white',
            }}
          >
           <Stack direction={"row"}>
          <VoiceInput/>
          <VoiceInput2/>
          <TextToSpeechDemo/>
            </Stack> 
          </Box>
        </Fade>
      </Container>
    </Background>
  );
}
