import type { Friend } from '../types';

export function getNextBirthday(friends: Friend[]): Friend {
  const today = new Date();
  const currentYear = today.getFullYear();

  let closest: Friend | null = null;
  let closestDiff = Infinity;

  for (const friend of friends) {
    const [month, day] = friend.birthday.split('-').map(Number);

    // Try this year first
    let birthdayDate = new Date(currentYear, month - 1, day);

    // If birthday passed this year, use next year
    if (birthdayDate < today) {
      birthdayDate = new Date(currentYear + 1, month - 1, day);
    }

    const diff = birthdayDate.getTime() - today.getTime();

    if (diff < closestDiff) {
      closestDiff = diff;
      closest = friend;
    }
  }

  return closest!;
}

export function getDaysUntilBirthday(birthdayMmDd: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentYear = today.getFullYear();
  const [month, day] = birthdayMmDd.split('-').map(Number);

  let birthdayDate = new Date(currentYear, month - 1, day);
  birthdayDate.setHours(0, 0, 0, 0);

  // If birthday passed, use next year
  if (birthdayDate < today) {
    birthdayDate = new Date(currentYear + 1, month - 1, day);
  }

  const diffTime = birthdayDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

export function isBirthdayToday(birthdayMmDd: string): boolean {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return birthdayMmDd === `${month}-${day}`;
}
