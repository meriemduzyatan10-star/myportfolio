# Project memory

## Product intent & audience

- Personal portfolio for Meriem Jlassi, a Business Computing student specializing in E-Business (Vite + React).
- Audience: recruiters; goal is a memorable immersive experience showcasing skills, projects, and curiosity.
- Identity, CV, and photo are real (user-uploaded): profile includes one observation internship and two academic projects; location is Tunis, Tunisia.
- Contact: email meriemduzyatan10@gmail.com (updated site-wide via shared profile data), LinkedIn https://www.linkedin.com/in/meriemjlassi, GitHub https://github.com/meriemduzyatan10-star.

## Brand personality & voice

- Cosmic editorial tone — "personal digital universe" where Business × Technology × Data intersect; explicitly not childish fantasy, gaming, or music-site vibes.
- Recently steered more professional: overly poetic phrasing replaced with sober, career-oriented, recruiter-friendly wording and labels; cosmic identity kept but toned down. Natural, simple, professional English; avoid exaggerated or generic AI-sounding copy.
- Professional content always prioritized over decorative visuals.

## Visual design & UX direction

- Cosmic/nebula art direction inspired by an "OVERCOME" reference: deep-space textures, floating stars/particles, glowing elements, luminous gradients; purple-enriched palette (midnight-purple backgrounds, violet gradients/haze, subtle glows) with magenta, pink, and neon-green accents retained, saturation kept in check.
- Cosmic decorative elements now kept more discreet per the professionalization pass; butterflies/botanical motifs subtle and elegant.
- Editorial asymmetric layouts, overlapping/layered elements, large visual moments, varied section compositions — one connected experience, not repeated card grids.
- Animations: entrance reveals, scroll-triggered effects, parallax, pulsing glows, animated gradients, slow floating particles. Lightweight, smooth, mobile-optimized, respect reduced-motion, never distracting from content.
- Hero: real photo (facial features untouched), name, professional identity, short intro, Business × Technology × Data visual, project/CV/contact CTAs.
- Skills: real CV-based categories (Programming, Web, Databases, Data/Business tools, Design, Soft skills) as elegant tags/cards — no invented skills or percentage bars.
- Projects: cards with glowing borders, hover effects, real screenshots when available; KHODHRA BY ESSECT as a placeholder card with "In Progress" label.
- Section order: Home, About, Skills, Experience, Projects, Contact; responsive desktop→mobile with mobile-specific design care.

## Decisions, constraints & rationale

- Only real content: all invented placeholders, fake proficiency metrics, and fabricated experience removed; CV is the single source of truth for skills/education/experience.
- Contact form persists to a Supabase database table (client in a dedicated module); success state shown only after actual save; validation, loading, and error states. Credentials live in secure storage/env, never hardcoded.
- Project data centralized in a data file; reusable components wired in `App`.
- Real CV PDF uploaded and wired: all "Download CV"/"Download PDF" buttons trigger a true download with a clean filename. The study-plan PDF must never be substituted for the CV. Typecheck and production build verified passing.
- Refinement-only constraint (no redesign) honored; logo, sections, colors, and animations preserved during the professionalization pass, which touched only copy/labels/presentation.

## Open questions & assumptions

- KHODHRA BY ESSECT: concept, objectives, tech, and details to be provided by the user later; card stays placeholder until then.
- Waiting on real project screenshots/details for the two academic projects; internship details limited to what CV states.
- Assumed the purple-enriched OVERCOME palette (magenta/pink/neon-green accents) is the approved direction; unconfirmed if further palette tweaks are wanted.
- Assumed the sober, recruiter-oriented tone is the desired long-term voice; confirm if the user wants more of the original poetic flavor back.
- No custom domain/deployment discussed yet.