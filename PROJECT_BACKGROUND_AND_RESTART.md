Project Background & Restart
This is a complete restart of a homeschooling application that previously failed due to the developer’s (my) initial lack of programming ability. I am now returning with significantly stronger skills and a clear plan to ship it successfully. The app is being built specifically for my daughter’s homeschooling journey in the state of Indiana.

Core Vision & Purpose
RealmForge is a deeply personalized, immersive educational adventure game designed exclusively for one student (my daughter). It must:

Grow organically with her opinions, interests, age/grade level, and Indiana state academic guidelines.
Maintain a clear trajectory toward collegiate acceptance (Ivy League level readiness) while never requiring her to exceed Indiana state minimum guidelines.
Feel exactly like the most addictive popular Roblox games (open-world building, tycoon-style progression, roleplay, obby-style quests, endless creativity, and “just one more” dopamine pull).
Deliver real educational skill development (intelligence + real-life value) without ever feeling like school.

Non-Negotiable Educational Philosophy

Zero testing, zero grading, zero judgement. There are no quizzes, scores, red marks, leaderboards, or pass/fail mechanics.
Her opinions and choices are never weighed or judged — they are sacred and drive the entire experience.
Failure is a first-class outcome — it is celebrated as valuable data that teaches the system exactly where to provide better support and growth opportunities next time.
Success is measured purely by progress and participation, never by “ability to not fail.”
Every interaction must encourage growth and participation while adding genuine real-life value (creativity, problem-solving, systems thinking, planning, research, communication — all skills that transfer directly to college and career).
The entire system is a no-shame environment that builds a lifelong “hooked on learning” mindset through positive reinforcement.

How the Program Works & Grows With Her
She is the Realm Keeper in an ever-evolving 3D living universe she creates and shapes. The game is 100% driven by a smart adaptation engine that treats every choice as input:

Session start: She freely picks “Adventure Seeds” (themes based on her current mood, interests, and opinions). These become the theme for that play session.
During play: The game quietly observes what she spends time on, what she builds/explores, how she solves problems, and any family/home-life details she naturally shares.
Session end: The Realm literally evolves in real time — new biomes, quests, mechanics, and content unlock based on everything she just did.
Long-term growth: Over months and years the game builds a completely unique learning path that is 100% hers. It incrementally learns about her family life, home life, opinions on various topics, and interests, then reshapes the entire world around them. The world feels alive and responsive to her exactly.

The system is self-paced with zero pressure. She decides when the Realm “levels up” to the next grade band. If she wants to stay in one creative era for six months, that is perfect.
Indiana Academic Standards (ELA, Math, Science, Social Studies, etc.) are baked in invisibly and automatically satisfied through gameplay. Every mechanic is pre-mapped to standards, but she never sees “learning” — she just sees fun quests that happen to build exactly the skills colleges expect.
A private Adventure Journal automatically logs everything. As the parent, I can export rich, plain-English descriptions that become perfect homeschool transcripts for college applications. Time tracking and evidence of learning are handled automatically to satisfy Indiana’s flexible homeschool requirements (180 days of equivalent education).

Gamification & Addictive Roblox-Style Experience
The game deliberately uses the same addictive principles as top Roblox titles, refined for education:

Unlimited creative freedom (build anything: worlds, creatures, cities, stories, machines).
Quest design that blends Roblox Obby + Tycoon + Roleplay mechanics.
Micro-achievements, badges, and leveling system with beautiful particle effects, sounds, and positive “Realm Echo” voice lines.
Random reward systems (loot chests, rare cosmetic drops, surprise biome unlocks) tied to real skill-building.
Dopamine loops engineered around progress and participation, not correctness.
No fail state — every “mistake” (volcano eruption, collapsed structure, etc.) becomes a funny story branch or exciting new discovery that advances the world.
Streaks and daily surprises with zero penalty for missing days.
The Realm itself feels alive and changes based on her actions, creating that “just one more session” pull while quietly building intelligence and a hooked-on-learning habit.

Technical Requirements & Stack (Web-First SaaS)
The app must launch as a web-based SaaS that works instantly on any computer browser and on iPhone (as a Progressive Web App — she simply “Adds to Home Screen”). It must be 100% upgradeable later to a native Apple App Store app and Windows .exe with almost no code rewrite.

Chosen Tech Stack (one codebase, multiple platforms):

Game Engine: Godot 4.3+ (GDScript) — full 3D Roblox-like capabilities, exports natively to HTML5 (web/PWA), iOS, and Windows .exe.
Web SaaS / PWA: Godot HTML5 export hosted on Vercel (or Netlify). Full offline support.
Backend & Persistence: Supabase (Postgres + Auth + Realtime) for cloud saves, progress sync, and parent dashboard.
Personalization & Adaptation AI: Supabase Edge Functions + Claude 3.5 / Grok API (or local Ollama in future) — analyzes every session to learn her opinions, family stories, home life, and interests, then generates next content.
Parent Dashboard: Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui for transcripts, standards mapping, and journal export.
Deployment: Vercel for web. Godot export templates for native iOS and .exe later.

All languages are deliberately beginner-to-intermediate friendly (primarily GDScript with Python-like syntax). The architecture is clean and solo-dev manageable.

Key Features Summary (All Must Be Present)

Web SaaS first (computer + iPhone PWA), seamless upgrade path to native apps.
Deep personalization that learns family, home life, and opinions incrementally with every interaction.
Curriculum automatically tailors to the individual student while staying within Indiana guidelines (Ivy League trajectory emerges naturally, never forced).
Full Roblox-style addictive gameplay with dopamine loops, micro-achievements, badges, leveling, random rewards.
No-shame, progress-focused system where failure is celebrated data.
Private Adventure Journal → automatic homeschool transcripts.
Always fun, always positive, always encouraging.

This document is the complete, unaltered seed of the entire project vision as of April 20, 2026. Every requirement, constraint, and detail we have discussed is captured here. The repository exists to turn this vision into reality — starting with a working demo world she can play as soon as possible.