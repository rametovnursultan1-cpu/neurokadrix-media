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
