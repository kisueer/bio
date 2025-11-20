import React, { useEffect } from 'react';
import { VIDEO_BACKGROUND_URL } from './constants';
import ProfileCard from './components/ProfileCard';
import { useTypewriter } from './hooks/useTypewriter';

function App() {
  // Title Animation Logic
  const titleText = useTypewriter({
    texts: ["kisueer"],
    typingSpeed: 300,
    deletingSpeed: 150,
    pauseDuration: 2000,
    loop: true
  });

  useEffect(() => {
    // Cursor effect for title
    document.title = titleText + "|";
  }, [titleText]);

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
      
      {/* Background Video */}
      <div className="fixed inset-0 z-0">
        <video
          key={VIDEO_BACKGROUND_URL}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src={VIDEO_BACKGROUND_URL} type="video/mp4" />
        </video>
        {/* Fallback gradient if video fails/loads slowly */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black -z-10" />
      </div>

      {/* Overlay to darken video slightly for better readability */}
      <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-0 backdrop-blur-[2px]"></div>

      {/* Main Content */}
      <main className="z-10 w-full flex justify-center py-10">
        <ProfileCard />
      </main>

      {/* Global Styles for custom animations */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </div>
  );
}

export default App;