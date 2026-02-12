import React, { useState } from 'react';
import { IntroTerminal } from './components/IntroTerminal';
import { Scene3D } from './components/Scene3D';
import { AppPhase } from './types';

// Extend Window interface to include our custom audio controller
declare global {
  interface Window {
    audioController: {
      start: () => void;
      crossfade: () => void;
      toggle: () => boolean;
    };
  }
}

const App: React.FC = () => {
  const [phase, setPhase] = useState<AppPhase>('INTRO');
  const [isMuted, setIsMuted] = useState(false);

  const handleIntroComplete = () => {
    setPhase('SCENE');
    // Trigger audio crossfade from Intro to Main
    if (window.audioController) {
      window.audioController.crossfade();
    }
  };

  const handleFinale = () => {
    setPhase('FINALE');
    // Main audio continues playing during finale
  };
  
  const toggleMusic = () => {
    if (window.audioController) {
       const mutedState = window.audioController.toggle();
       setIsMuted(mutedState);
    }
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative font-sans">
      
      {phase === 'INTRO' && (
        <IntroTerminal onComplete={handleIntroComplete} />
      )}

      {(phase === 'SCENE' || phase === 'FINALE') && (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${phase === 'SCENE' ? 'opacity-0 animate-[fadeIn_2s_forwards]' : 'opacity-100'}`}>
          <Scene3D onFinale={handleFinale} />
        </div>
      )}
      
      {/* Minimalist Music Toggle */}
      <div className="absolute top-6 right-6 z-40">
         <button 
           onClick={toggleMusic}
           className="text-white/30 hover:text-white/80 transition-colors p-2"
           title="Toggle Music"
         >
           {isMuted ? (
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6 4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
               </svg>
           ) : (
               <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                 <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
               </svg>
           )}
         </button>
      </div>
    </div>
  );
};

export default App;