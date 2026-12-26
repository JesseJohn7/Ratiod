# RATIOD 🥊

**Two X accounts. Five rounds. One winner.**

Ratiod turns any two X profiles into an anime-style stick fight, then gives you a result card to share.

**Play it:** https://ratiod-eight.vercel.app

Built for Mindcase's **Break the Feed** hackathon.

## How it works
1. Enter your X handle and your rival's.
2. Watch the fight. The winner knocks out the loser.
3. Share the result card or call your rival out on X.

## The five rounds
| Round | What wins |
|---|---|
| Clout | More followers |
| Aura | Higher followers-to-following ratio |
| Grind | More total posts |
| Pull | More followers per post |
| OG | Joined X earlier |

The most rounds wins. If rounds are level, followers decide.

## Features
- No sign-up needed
- Profile pictures on animated stick fighters
- Downloadable and shareable result card
- Rematch links with both names filled in
- Mobile-friendly design

## Built with
- React and Vite
- Vercel serverless functions
- [Mindcase API](https://mindcase.co) for X profile data

The API key stays on the server. Lookups are cached in memory and requests are rate limited to save credits.

## Run locally
```bash
git clone https://github.com/JesseJohn7/Ratiod.git
cd Ratiod
npm install
```

Create `.env.local`:
```
MINDCASE_API_KEY=your_key_here
```

Then start it:
```bash
npm run dev
```

## Note
Ratiod uses public profile stats and is made for fun. It isn't affiliated with X.

Made by [@JesseJohn7](https://github.com/JesseJohn7)