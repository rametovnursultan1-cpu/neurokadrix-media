# Contests

## Higgsfield RUN:TIME Hackathon (watching for start; trigger «Higgsfield RUN:TIME — следить за стартом и сделать фильм», every 4 h)
Owner goal (2026-12-07): WIN THE MAIN PRIZE ($50,000). The film must be very strong and carry real meaning. Budget ≤ 800 Higgsfield credits.

### Known rules (check the official page at start — official rules win)
- 48 h window; secret assignment revealed at start; film 45–90 s; horizontal 16:9 or square; made in Higgsfield (Cinema Studio / Contest Project, any Higgsfield model).
- All music, voices, dialogue AI-generated (own voice / licensed music = disqualification). No real faces/voices as input, no copyrighted characters.
- Submit: public X post with title + «Made in @higgsfield» → paste the post link on higgsfield.ai/contests/runtime-contest → Submit entry. Solo. Up to 200 entries. Judged by Higgsfield Creative Team on quality (past contests: cinematic quality, storytelling/creativity, technical execution; engagement sometimes counted → post EARLY in the window, not at the end).
- Prizes: 5 × $50,000, 50 × $5,000.

### What wins (craft rules for our film)
1. ONE hero, ONE want, ONE obstacle, a COST — and a last image that changes the meaning of everything before it (twist of meaning, not of plot). No effects montage.
2. Meaning = one universal human truth said without words (time with people we love, courage to start, what we leave behind, small kindness changes a life). The assignment is the lens; the truth is the heart.
3. First 3 s: the most striking image + a question in the viewer's head. Last 5 s: silence → final image → title card.
4. Structure for 60–75 s: Hook (0–5) → World & want (5–20) → Obstacle/escalation ×2 (20–45) → Cost / darkest moment (45–55) → Turn + final image (55–70) → Title (70–75).
5. 11–14 shots, shot-size variety: wide establishing, medium, close-up on eyes/hands, one insert detail that returns at the end (the «object» that carries the meaning), one POV. Readable geography; keep screen direction.
6. Consistent hero: first generate a hero key image (face, clothes, palette), then every video shot from that reference (image-to-video). Same wardrobe and light logic in every shot. Max 2 locations.
7. Look: one strong palette (e.g. teal night + warm practical light), anamorphic 2.39 letterbox, film grain light, slow push-ins; avoid AI-looking chaos, morphing hands, text inside generated frames.
8. Sound is half the film: AI score that builds (Higgsfield music model), 3–5 designed SFX (heartbeat, clock, breath, wind), 1 s of total silence before the turn; at most 1–2 lines of AI voice — or none.
9. Cut on motion, 3–6 s per shot, no shot repeats; xfade only for time jumps.
10. Title: short, with a double meaning tied to the assignment. X post: title + 1 line of meaning + «Made in @higgsfield».

### Budget plan (≈35 credits per 5 s video shot on the default model; check estimate_*_cost first)
- Hero/key images: ≤ 60 · Video shots: 14 × 35 ≈ 490 · Retakes reserve: ≈ 150 · Music/SFX/voice: ≈ 50–100. Total ≤ 800.
- Retake only shots that break the story (face change, broken hands, wrong action).

### Pipeline
1. Read assignment → 3 loglines → pick the one with the strongest final image → shot list (studio/films/contest/shots.json).
2. Hero key image → per-shot start frames if needed → image-to-video 16:9 → download to studio/films/contest/raw/.
3. Score + SFX + voice in Higgsfield → download.
4. Edit: `python3 studio/scripts/contest_edit.py edit.json film.mp4` (trim/speed per shot, xfades, cine grade, 2.39 letterbox, PNG title cards, music/SFX/voice mix → −14 LUFS, H.264/AAC). Tested 2026-12-07.
5. Contact sheet (10+ frames) → fix → final → cover frame JPG → send to Nursultan with X post text and submit steps.

### Seed ideas (adapt to the assignment; never copy existing films)
- «Last Train» — an old man in a snowy steppe town repairs a broken station clock every night so his grandson's train «won't be late»; final image: the train arrives, the boy is grown, the clock starts ticking. Truth: time spent waiting is love.
- «Runtime» — a delivery courier's phone timer rules every second; he stops once to help a lost child; final image: the timer hits 0:00 and he is smiling for the first time. Truth: the minutes we «lose» for others are the ones we keep.
- «Sand» — a girl builds a sandcastle every day before the tide; the sea always wins; final image: dozens of children building beside her. Truth: what we start outlives us.

## Research 2026-12-08: Higgsfield Global Film Festival ($1M) — what won and how
Sources: official rules page (higgsfield.ai/contests/higgsfield-global-film-festival?tab=rules), laurelume.com, aimoviebase.com, creatorstoolbox.com, curiousrefuge.com, input.ink, bottlerocketcontent.com (Fukushima pipeline), aistlabs.ai, Higgsfield blog (Cinema Studio guide, camera control), professionalstoolkit.com (Cinema Studio 4.0), Higgsfield enterprise prompting guide.
Limit: the festival project pages with full prompts/generation history (higgsfield.ai/@user/projects/...) are JavaScript pages — not readable from the cloud container. They can be studied through Claude in Chrome on the owner's computer.

### Winners (5,000 entries, 176 countries; jury: Ed Catmull, Phedon Papamichael, Paul W. S. Anderson, Alex Proyas)
1. **Listen to Meh** — Purga Studio (Argentina), $500K. ~5–6 min, NO DIALOGUE, comedy. A gaucho's daily routine is broken by a sheep that keeps returning to his roof. Built from design/reference sheets of the gaucho, the sheep, the house and the landscape first → shot planning → generation from those references → consistent characters. Simple, warm, universal, readable without words.
2. **Fukushima** — AIST team (4 people), $200K. ~3 min ONE-SHOT. A veteran engineer believes the plant will withstand the disaster. 3,514 generations (Seedream 5 Pro 65% of images, GPT Image 2.0/2.5, Seedance 2.5 for video). Continuity: characters, geography, camera path and destruction match start to finish; references named by role tags (@engineer, @helmet prop, @reactor location); Seedance 2.5 Edit to regenerate only broken frames (keep frames 1–49 and 121–168 of a 7-s clip, redo 50–120). Jury praised immersive sound.
3. **The Field Agent** — Zack Murray (USA), $100K. A drive-in movie fan unexpectedly gets a mission (genre homage + heart).
4. Audience Choice **The Tortoise and the Hare** — Dae Hyeong Kang (Korea): a rabbit expedition into a forbidden tomb for the Golden Tortoise (known fable re-imagined as adventure).
Honorable mentions incl. FIX (paper world, anxious singer finds a pushpin that holds anything in place), ROAR (father & daughter in a dinosaur park), The Elevator (nine surreal floors), BALLAST, Soulless, THE COAT, Morek, Lullaby, GIRLS/DEMONS, HUNGER.
Talent Contest (earlier): 1st ANTHROPY by kasheev ($200K); a 2-minute film won $150K.

### Patterns in the winners
- A small, concrete, human situation (one man + one sheep; one engineer + one decision; one fan + one mission) — not a grand concept. Emotion and humour over spectacle.
- Characters designed FIRST (reference sheets: face, outfit, props, location) and reused in every shot → zero identity drift. Few characters (1–2), few locations.
- Wordless or near-wordless storytelling that works in any language; sound (AI score + designed effects) carries emotion.
- A recurring object/action that escalates (the sheep on the roof keeps coming back) → rhythm + payoff.
- Craft: consistent geography and camera path, consistent light; fix bad frames surgically instead of accepting artefacts; 3–5 generations per usable clip are normal.
- Originality: winners took a fresh, specific world (gaucho farm, nuclear plant, folded-paper world) and a very specific character.

### Technical facts (Higgsfield, checked 2026-12-08)
- Seedance 2.5 (default video model): 4–30 s per clip; modes t2v / omni_reference (start_image, end_image, up to 30 image refs, video & audio refs) / video_edit (regenerate part of a clip) / video_extension; native audio on/off; 480p draft → finalize later.
- Prices for 5 s 16:9: draft 480p = 15 credits, 720p = 35, 1080p = 80. 1080p for a whole film is outside an 800 budget → plan: 480p drafts to choose takes, finals 720p (upscale only the 2–3 key shots if credits remain).
- Cinema Studio: camera bodies (Modern, 35mm, 8mm, DV), lenses (Clean Sharp, Anamorphic, Vintage Anamorphic, Warm Vintage, Halation), aperture f/1.4–f/11, 30+ movement presets, 50+ palettes, lighting presets, genre, Tempo (Single Shot for one take), Elements for characters/locations/props, up to 21:9; Cinema Studio Video 3.0 model (4–15 s). A Cinema project can be created via MCP create_project(surface="cinematic_studio").
- Prompting (Higgsfield guide): sections in fixed order — scene context, active @references (only those in the shot, with their role), location map, first-frame blocking, optics, camera (start → path → end, speed, easing, «no zoom»), action timing in ranges (0:00–0:03 one action each), physics, lighting, audio, positive locks. Say «one continuous take» or name each cut. Avoid hype words, vague «same as before», conflicting framing, negatives-only lists, re-describing what a reference already defines.
- Camera: dolly-in for intimacy (not zoom), slow constant speed with a gentle settle at the end; one move per shot; lock lens/body/movement wording across shots.

### Updated plan for RUN:TIME (45–90 s)
- Story: one character (+ at most one partner/animal/object), one location (max two), wordless, one recurring object/action that escalates and pays off in the last image.
- Pre-production first: hero sheet + location sheet + prop sheet (images), named @char_ / @loc_ / @prop_ tags.
- 10–12 shots × 5–6 s (= 60–70 s). Draft each at 480p (15 cr), pick the best, final at 720p (35 cr); use video_edit to fix only broken frames.
- Budget ≈ images 60 + drafts 12×2×15 = 360 + finals 12×35 = 420 → ~800 (tight: cut drafts to 1–2 per shot as needed, never exceed 800 without asking the owner).
- Sound: AI score + designed SFX; a 1-s silence before the final image; no dialogue or 1 line.

### OWNER DECISIONS (2026-12-08) — override everything above
- NOT about Kazakhstan, NOT a historical theme.
- The story belongs to the MAIN HERO: a personal arc — who he is at the start, what he wants/fears, what he loses or risks, how he changes by the last image. The assignment is the frame; the hero's inner change is the heart. Universal, contemporary or timeless setting.
- Ignore the "Seed ideas" above that use a steppe/Kazakh setting; write 3 new loglines around a hero's personal transformation.

### CHOSEN FILM (owner, 2026-12-08): «THE EMPTY CHAIR» — full pre-production in studio/films/contest/empty_chair.md
- Photoreal live-action look (real people, not animation); English for any on-screen text; care for cutting, realism, light, character, details, extras/background.
- Do not generate anything before the contest starts. On start: adapt the beat that carries the secret assignment, then follow empty_chair.md.
- Budget: awaiting owner's choice (800 cap / ~970 for 720p / ~1870 for 1080p). Balance 2026-12-08: 1258.9.

### 1080p cost check (2026-12-08, estimate_video_cost, 6 s, 16:9)
- Kling 4.0 1080p image-to-video: 22.5 cr (3.75/s) — start/end frame, up to 10 refs, elements, HDR, video-edit.
- MAGI-2 1080p: 15 cr (2.5/s) — first/last frame, refs, native audio, slower.
- Seedance 2.5: 1080p 96 cr (16/s), 720p 42, draft 18. Cinema Studio Video 3.0 1080p: 78 cr.
→ Plan: 1080p with Kling 4.0 (main) — ~77 s × 3.75 × 2 takes ≈ 580 + images 60 + audio 30 ≈ 670 credits (fits 800). First in the window: test the same hard shot (Arthur close-up laugh) on Kling 4.0, MAGI-2 and a Seedance draft; pick the most realistic model, then generate all shots on it. If the official rules restrict the Contest Project to certain models, use the best allowed one.

### Compliance checklist to verify on the official RUN:TIME rules at start (before any generation)
- [ ] length 45–90 s (ours ~75 s incl. title)  - [ ] horizontal 16:9 (letterbox inside 16:9 OK)  - [ ] all generations in the Contest Project, inside the 48 h
- [ ] allowed models / any resolution or file requirements  - [ ] watermark / packshot requirement  - [ ] all audio AI-generated and uploaded to the project
- [ ] no real people's likeness, no protected IP, no logos  - [ ] minors depicted only as fictional AI characters, nothing inappropriate
- [ ] public X post: title + «Made in @higgsfield» (+ any required hashtag)  - [ ] submit link on the contest page; solo entry

### OWNER APPROVAL (2026-12-08): «давай с 1080р, даю полный доступ» — 1080p plan approved (Kling 4.0 main, ~670 credits, cap 800). The watcher session may start generating immediately after the contest opens, without asking again (except if the cost would exceed 800 or the rules force a pricier model — then ask).

## 2026-12-08 — RUN:TIME submission
- Film: THE EMPTY CHAIR, 76.6 s, 1080p, watermark, credits "DIRECTED BY RAMETOV NURSULTAN".
- X post v1 2130080921147802076 — DELETED by owner (text >280, required line could fall under Show more). New post via contest form pending.
- Next: owner submits this link on the contest page (deadline 9 Dec 16:59 Almaty). X page not fetchable by tools (robots) — owner self-checks.
- 2026-12-08: SUBMITTED ✅ ("Your film is in", project now public). Keep X post + account public until results (12 Dec). X post: https://x.com/rametov32768/status/2130093962115592544
- 2026-12-08 01:05 UTC: watcher trigger fired after submission (contest started 07.12 12:00 UTC, deadline 09.12 12:00 UTC; assignment: green colour). Trigger disabled; no new film, 0 credits spent.
