# Birthday Congratulations Website

Personalized birthday celebration website built with Astro, React, and Tailwind CSS. Features confetti animations and customizable themes per person.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Docker

```bash
docker build -t birthday-site .
docker run -p 8080:8080 birthday-site
```

## Adding Friends

Edit `src/data/friends.json`:

```json
{
  "id": "name",
  "name": "Display Name",
  "birthday": "MM-DD",
  "message": "Custom message",
  "image": "/images/friends/name.png",
  "theme": { "primary": "#hex", "secondary": "#hex" }
}
```
