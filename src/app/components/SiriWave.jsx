'use client';

import { VoiceChat } from '@mui/icons-material';

export default function ListeningMic({ active }) {
  if (!active) return null;

  return (
    <div className="spinner-container">
      {/* Outer spinning blur ring */}
      <div className="spinner-blur" />

      {/* Clear center mic icon */}
      <div className="mic-center">
        <VoiceChat className="mic-icon" />
      </div>

      <style jsx>{`
        .spinner-container {
          position: relative;
          width: 100px;
          height: 100px;
          margin: 20px auto;
        }

        .spinner-blur {
          background-image: linear-gradient(rgb(186, 66, 255) 35%, rgb(0, 225, 255));
          width: 100px;
          height: 100px;
          animation: spin 1.7s linear infinite;
          border-radius: 50%;
          filter: blur(8px);
          box-shadow: 0px -5px 20px rgb(186, 66, 255), 0px 5px 20px rgb(0, 225, 255);
        }

        .mic-center {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60px;
          height: 60px;
          background-color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          box-shadow: 0 0 10px rgba(0,0,0,0.1);
        }

        .mic-icon {
          font-size: 32px;
          color: black;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
