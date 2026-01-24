import { useState, useEffect } from 'react';

interface Props {
  birthday: string;
}

function getDaysUntil(birthdayMmDd: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentYear = today.getFullYear();
  const [month, day] = birthdayMmDd.split('-').map(Number);

  let birthdayDate = new Date(currentYear, month - 1, day);
  birthdayDate.setHours(0, 0, 0, 0);

  if (birthdayDate < today) {
    birthdayDate = new Date(currentYear + 1, month - 1, day);
  }

  const diffTime = birthdayDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function isBirthdayToday(birthdayMmDd: string): boolean {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return birthdayMmDd === `${month}-${day}`;
}

export default function Countdown({ birthday }: Props) {
  const [mounted, setMounted] = useState(false);
  const [days, setDays] = useState(0);
  const [isToday, setIsToday] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDays(getDaysUntil(birthday));
    setIsToday(isBirthdayToday(birthday));

    const interval = setInterval(() => {
      setDays(getDaysUntil(birthday));
      setIsToday(isBirthdayToday(birthday));
    }, 60000);

    return () => clearInterval(interval);
  }, [birthday]);

  if (!mounted) {
    return (
      <div className="bg-white/30 rounded-2xl p-4 backdrop-blur-sm">
        <p className="font-display text-2xl">Laster...</p>
      </div>
    );
  }

  if (isToday) {
    return (
      <div className="bg-white/30 rounded-2xl p-6 backdrop-blur-sm animate-pulse-slow">
        <p className="font-display text-3xl md:text-4xl font-bold">
          🎉 Det er bursdagen din i dag! 🎉
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/30 rounded-2xl p-4 backdrop-blur-sm">
      <p className="font-display text-xl text-white/80">Bursdag om</p>
      <p className="font-display text-4xl md:text-5xl font-bold mt-1">
        {days} {days === 1 ? 'dag' : 'dager'}
      </p>
    </div>
  );
}
