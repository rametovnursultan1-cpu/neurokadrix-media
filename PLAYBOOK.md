# neurokadrix daily playbook

Daily content pipeline for **Instagram @neurokadrix** (Russian reels) and **YouTube channel** (English long videos).
The owner is Нурсултан; talk to him in Russian, short and clear.

## Hard rules
- **Higgsfield is used ONLY for voiceover** (`text2speech_v2`, variant `elevenlabs`, voice_id `e2a2d2e6-9ed2-59cd-82af-feaa27f8a678`, voice_type `preset`, `use_unlim: false`). Never generate images or video in Higgsfield. All animation is drawn in code (this repo + lemo-opuscar library).
- **Nothing is published without the owner's "публикуй" (or similar yes) in the chat of that day's session.** Prepare, send previews, wait.
- Every fact, number and date in a script is checked with a web search first. If it can't be verified, cut it.
- Reels ≤ 60 s, 1080×1920. YouTube long videos 7–12 min, 1920×1080, English, file ≤ 100 MB for upload.
- Budget: ~2 credits per reel voice, ~15–20 per long video. Check `balance` before generating; stop and tell the owner if < 100 credits.

## Accounts (Windsor.ai connector)
- Instagram: connector `instagram`, account `17841416563360944` (neurokadrix). Publish: `create_video_post` with `video_url`, `caption`, `thumb_offset` (ms), `share_to_feed: true`. Publishes immediately (no scheduling).
- YouTube: connector `youtube`, account `143385`. Publish: `upload_video` with `video_url`, `title`, `description`, `tags`, `category_id: "27"`, `made_for_kids: false`, `privacy_status: "public"` (or `private` + `publish_at`). Thumbnails/subtitles cannot be set via API: send the owner the thumbnail .jpg and .srt to upload in YouTube Studio.
- Stats: `get_data` connector `instagram`, fields `timestamp, media_caption, media_views, media_reach, media_shares, media_saved, media_like_count, media_comments_count, media_permalink`, `date_preset: last_14dT`.

## Public video URLs (required by both APIs)
Push finished files to a branch `media-YYYYMMDD` of this repo (orphan branch, only the video files), then use
`https://raw.githubusercontent.com/rametovnursultan1-cpu/neurokadrix-media/media-YYYYMMDD/<file>`.
Also put a `manifest.json` in that branch: `[{"file": "x.mp4", "folder": "instagram"|"youtube", "name": "YYYY-MM-DD Название.mp4"}]` (YouTube: also the thumbnail .jpg and .srt). The desktop-sync task copies these to the owner's laptop folders «Видео для Instagram» / «Видео для YouTube».
Delete `media-*` branches older than 14 days (`git push origin --delete media-...`). Keep `main` code-only.

## Schedule (Asia/Almaty, UTC+5)
- Daily: 3 reels → 12:00, 18:00, 21:00.
- Mon / Wed / Fri: + 1 YouTube long video (publish ~19:00, or `private` + `publish_at`).
- Run starts in the morning; previews must reach the owner by ~11:00.
- Before planning times, read `state/published.md`: rows marked `scheduled` already hold their slot. Never double-book a slot; put extra reels into the next free slots (next day if needed) and say so in the approval message.

## Daily procedure
1. **Setup:** `sh studio/setup.sh` (installs lemo-opuscar into `$HOME/lemo-opuscar`, copies our films). Tools: `studio/scripts/build.sh`, `sheet.sh`, `vo.sh`.
2. **Learn:** read `state/mistakes.md` first and avoid every listed mistake. At the end of the run, add any new mistake/fix you hit today.
   **Trends:** web-search this week's Instagram Reels trends (formats, hooks, topics, audio) in the Russian-speaking/Kazakh segment, log 3–5 in `state/trends.md`, and build at least one of today's reels on a current trend.
   **Skills:** use the installed skills where they fit — reels-script, hook-writer, caption-writer, trend-jacking, instagram-seo, viral-reverse-engineering, youtube-long-form, youtube-publishing-and-metadata, ai-film-script-storyboard.
3. **Analyze:** pull last 14 days of Instagram stats. Compare views/reach/shares/comments per reel. Update `state/learnings.md` (what works / what doesn't, in a few lines) — keep it short, roll old notes into a summary.
4. **Plan 3 reels:** pick topics from the mix (психология, саморазвитие, бизнес, головоломки), weighted by `state/learnings.md`. Don't repeat anything in `state/published.md`. Each reel: hook in the first 2 s, visual change every 2–3 s, viewer must DO something (count, choose, answer) and write a number/answer in comments.
5. **Script + fact-check**, then voice lines via Higgsfield batch (one line per scene), `vo.sh` each into `films/<id>/vo/<n>.wav`.
6. **Animate:** copy the closest template (`r1` habits/data, `r2` interactive test, `r3` choose-an-option business, `psy6` counting puzzle, `psy5` HUD puzzle) into a new film folder, rewrite scenes. Use `films/pop-common/pop.js` (stickers, wipes, confetti, captions). Vary palette and visual devices so reels don't look identical. Fonts: Montserrat + Russo (Cyrillic).
7. **QA:** `sheet.sh` contact sheet at 10–18 time points, look at it, fix overlaps/clipped text/empty frames. Then `build.sh <film> <name> <key> synth`. Loudness must be about −14 LUFS.
8. **YouTube days:** long video in the `gur` style ("Ask a Caveman" — Gur answers questions; or a new character/topic if stats say so). Use `films/gur` (film.js, align.py, mix.py, `img/` art already drawn). Pipeline: script.json/seq.json → TTS → `align.py` → render 1920×1080 → `mix.py` → mux → 2-pass encode under 100 MB → thumbnail (1280×720) + .srt. Chapters + sources in the description.
9. **Send for approval:** `SendUserFile` the videos + covers, and a message with each caption and planned time. Ask: «Публикую по расписанию?»
10. **After "yes":** push to `media-YYYYMMDD`, then schedule each publication with `send_later` at its time (message = exact execute_action params). After each publish, append to `state/published.md` (date, time, title, media id/URL, topic, format). Commit `state/` to `main`.

## Caption style (Instagram, Russian)
First line = hook question/provocation + emoji. 1–2 lines of value. CTA asking for a number/answer in comments 👇. 4–5 hashtags.
