import { useEffect } from 'react';
import confetti from 'canvas-confetti';

interface Props {
  primaryColor: string;
}

export default function Confetti({ primaryColor }: Props) {
  useEffect(() => {
    const colors = [primaryColor, '#ffffff', '#ffd700', '#ff69b4'];

    // Initial burst
    const burst = () => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors,
      });
    };

    // Side cannons
    const sideCannons = () => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });
    };

    // Fire confetti on load
    burst();
    setTimeout(sideCannons, 250);
    setTimeout(burst, 500);

    // Random bursts every few seconds
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        confetti({
          particleCount: 30,
          spread: 60,
          origin: { x: Math.random(), y: Math.random() * 0.5 },
          colors,
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [primaryColor]);

  return null;
}
