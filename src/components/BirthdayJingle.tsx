import { useEffect, useRef, useState } from 'react';

export default function BirthdayJingle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const handleInteraction = () => {
      if (!hasInteracted && audioRef.current) {
        audioRef.current.volume = 0.5;
        audioRef.current.play().catch(() => {
          // Autoplay blocked, that's ok
        });
        setHasInteracted(true);
        setShowPrompt(false);
      }
    };

    document.addEventListener('click', handleInteraction, { once: true });
    document.addEventListener('touchstart', handleInteraction, { once: true });

    return () => {
      document.removeEventListener('click', handleInteraction);
      document.removeEventListener('touchstart', handleInteraction);
    };
  }, [hasInteracted]);

  return (
    <>
      <audio ref={audioRef} src="/audio/birthday-jingle.mp3" preload="auto" />
      {showPrompt && (
        <div className="fixed bottom-4 inset-x-0 flex justify-center z-50">
          <div className="bg-white/20 backdrop-blur-lg rounded-full px-6 py-3 text-white font-body text-sm animate-bounce cursor-pointer border border-white/30">
            🔊 Trykk hvor som helst for musikk!
          </div>
        </div>
      )}
    </>
  );
}
