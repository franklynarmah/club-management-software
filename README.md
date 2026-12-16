# UG Club Hub

A single place for every club at the University of Ghana, Legon. Students discover clubs and see every campus event in one calendar. Club executives manage members, events and attendance without losing everything at each handover.

> DCIT323 – Multimedia and Web Design · group semester project (team of 5)

## The problem

Club life at UG is scattered across WhatsApp groups, Instagram pages and word of mouth:

- Students don't know which clubs exist or what's happening this week.
- Execs track members and attendance in spreadsheets, or not at all.
- Every exec handover loses the member list, history and documents.

## What UG Club Hub does

| For students                        | For club execs                                   | For admins        |
| ----------------------------------- | ------------------------------------------------ | ----------------- |
| Browse and search clubs by category | Create and edit the club page (with cover video) | Approve new clubs |
| Join clubs in one tap               | Approve members and assign roles                 | Oversee all clubs |
| See one campus-wide events calendar | Create events and post announcements             |                   |
| RSVP and check in with a QR code    | Track attendance, export CSVs, see trends        |                   |

**Deliberately out of scope:** in-app chat (WhatsApp wins that) and payments/dues.

## Tech stack

- **Next.js (App Router) + TypeScript**: frontend and backend in one codebase
- **Tailwind CSS**: all styling, with our own components (no UI library)
- **Plain CSS animations**: keyframes, transitions and scroll reveals (no animation library)
- **PostgreSQL (Neon) + Prisma**: database and ORM
- **Demo login**: pick a seeded test user, stored in a cookie (no real authentication, by design)
- **Zod**: validation
- **qrcode + html5-qrcode**: QR generation and scanning
- **Vercel**: hosting, with a preview deploy on every PR

## Getting started

```bash
git clone https://github.com/franklynarmah/club-management-software.git
cd club-management-software
npm install
cp .env.example .env   # fill in DATABASE_URL
npx prisma migrate dev
npm run db:seed
npm run dev
```

## Team

Five of us, no fixed roles. Work is split by GitHub issues: at the start of each phase everyone claims 1–2 issues and owns them end to end (UI, backend, styling). Everyone takes at least one multimedia task and one backend task, and reviews at least one PR a week.
