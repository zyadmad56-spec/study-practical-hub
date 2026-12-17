# CodeLab Study Hub — Python DS & Power BI Analytics

Interactive dual-track Study & Practical Hub built with **React + TypeScript + Vite + Tailwind CSS + Pyodide (WebAssembly Python 3)**.

## Tracks
1. **Python Data Structures (Practical Exam)**: Strictly aligned to the 4 course decks (Basics/OOP, Arrays, Singly Linked List, Doubly Linked List) with step-by-step memory/pointer visualizers, real in-browser Python execution (Pyodide), automated tests for all official + extra Case Studies, and interactive Practice Questions.
2. **Data Analysis, Power BI and KPIs** covers Chapters 3–4 and four Lotus Egypt sections from `Data Analysis (Power BI).pdf`. The study cards use PDF page positions and link to a separate Nile workshop. Project dashboards and business interviews are optional activities.

## Power BI Desktop workshop

Choose **Power BI & KPIs → Power BI Lab · Nile** or open `/#nile-lab`. Download both CSV files and follow the 11 checkpoints in order in a blank Desktop report. You can also jump from a lesson to the corresponding checkpoint. The app checks numbers entered by the learner. It never opens or reads a PBIX. The existing progress store and sync code carry workshop checks and results across sessions.

| Section | PDF pages | Nile practice |
| --- | --- | --- |
| Power Query | 6–61 | Import, profile, normalize, append and group |
| Data Model | 62–97 | Check channel keys, relationship direction and month sorting |
| DAX | 98–135 | Session counts and weighted bounce under slicers |
| Visualization | 136–170 | Trend, card interactions, drillthrough, bookmarks and phone layout |

`public/nile/Traffic.csv` contains TrafficID 1–300 from the fictional Nile project's Raw_WebsiteTraffic file. Customer and session identifiers are omitted. Mixed dates, device labels and flags are intentional. `Channels.csv` retains the first nine IDs and names in Raw_Channels and excludes the last conflicting key. These exercise totals apply to the download only.

Run `node --test tests/power-bi.test.mjs` after installing dependencies to recompute the checks, verify the lesson and question mappings and test sync and numeric parsing.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
Connect this GitHub repository directly to **Vercel** (`Import Git Repository`). Vercel auto-detects Vite (`npm run build`, output `dist`) and deploys permanently with automatic updates on every `git push`.
