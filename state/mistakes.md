# Mistakes & fixes — read before every run, add new ones every run

## Owner's rules (never break)
- Higgsfield ONLY for voiceover. No Higgsfield image/video generation (12-04: ~29 credits were spent on character art before the owner said no).
- Instagram = Russian, YouTube = RUSSIAN (since 2026-12-05; English YouTube video 04.12 got only 4 views, channel audience ~80% Kazakhstan). Follow "YouTube (RU) v2" in PLAYBOOK.md. Reels <= 60 s. Must be gripping, bright, never boring.
- Nothing goes public without the owner's "да" in that day's chat.

## Voice
- Robotic TTS voices were rejected. Use the Grady preset (e2a2d2e6-9ed2-59cd-82af-feaa27f8a678, ElevenLabs). Trim silence, speed up 1.05–1.07 (reels) / 1.10 (long English).
- Write numbers in words in TTS text ("двадцать один"), keep lines short, one line per scene → easy sync.
- Higgsfield batch: max 8 jobs running at once; submit in groups.

## Content
- Explainers without a viewer task get ~200–400 views; interactive reels (count / choose 1-2-3 / find your level / name the colour) get 2000+. Every reel needs a task + "пиши цифру в комментариях".
- Hook in first 2 s; something changes every 2–3 s; captions always on screen.
- Check every fact with a web search; cite sources in YouTube descriptions.

## Animation QA (always render a contact sheet and LOOK at it)
- Elements overlapping (calendar over the big number, 96-person grid over captions) → schedule entrances after the previous element leaves; keep the 1600–1760 px band for captions.
- Text clipped in stickers → size text with fit() and widen stickers.
- Polygon shapes looked crude (brain) → use 90+ points; the paper fire looked like a volcano → use multi-tongue flames.
- Title cards covering the face → move them up/smaller.
- Countdown rings overlapping captions → lift them above 1500 px.

## Long video (YouTube)
- English TTS paced ~130 wpm → 1.1× speed; target 7–12 min total.
- Whisper models can't be downloaded (HuggingFace blocked) → align captions by pauses with films/gur/align.py.
- Upload limit 100 MB → 2-pass x264 ~920 kbps for 11–12 min.
- Thumbnail and .srt can't be set via the API → send them to the owner; custom thumbnails need a phone-verified channel (youtube.com/verify).
- Mux of a 12-min film takes ~25 min, render ~27 min: start the long video first on YouTube days.

## Publishing
- Both APIs need a public URL → push to branch media-YYYYMMDD, use raw.githubusercontent.com links.
- Instagram publishes immediately (no scheduling) → use send_later at each slot.

## 2026-12-05
- build.sh crashed at the mix step: music tier (numba for pluck.py) wasn't installed → setup.sh now runs `deps music`.
- First timing of «Задача для Гарварда» came out at 62 s → compute DUR from voice lengths BEFORE animating; trim gaps (.25 s) and pause countdowns (3 s) to stay ≤ 60 s.
- Hidden-object reel: the «СЧЁТ ПОШЁЛ!» sticker covered a hidden snowman → overlays must never sit on hiding spots; put them in empty sky.
- Side stickers («ОБРАЗЕЦ», «УРОВЕНЬ») landed on the character's hat/arms; a chart badge hid the «+33%» label → check every sticker against the hero object/labels on the contact sheet.
- Drew a crimson shield with three books — too close to a real university's coat of arms → never imitate real logos/crests; use generic icons (graduation cap).
- CTA scene had ~4 s of empty middle before elements popped → first CTA element must appear within 1 s of the scene start.
- WebFetch of Wikipedia needed a permission prompt (unattended run, no answer) → use other sources (publisher PDFs, university pages) for fact-checks.
- Branch `media-test` is still used by already-scheduled posts → never delete non-dated media branches until their posts are out; the 14-day cleanup applies only to `media-YYYYMMDD`.
- 2026-12-05 21:00: the send_later publish of «Снеговики» was blocked by the session's auto-mode safety check (execute_action create_video_post denied) → the owner's earlier "да" is not enough for an unattended firing. Fixed: owner wrote «публикуй снеговиков» in chat → published at once. Fix: publish while the owner is in the chat, or ask him for a fresh confirmation at the slot time; tell him immediately if blocked.

## 2026-12-06
- One Higgsfield TTS job stayed "queued" for 5+ min while the others finished in under 30 s → after ~3 min, resubmit that single line as a new job and use whichever finishes first. Don't block the pipeline; animate other reels meanwhile.
- Two step-cards side by side (w 460 at x 300/780) overlapped, and so did ledger labels and values («КУПИЛ» under «−70 000») → for 2 columns keep card width ≤ 470 with centres at 285/795, and for 3 in a row use ≤ 340. In ledgers, put the label at the left edge and the value right-aligned with ≤ 70 px font.
- First layout left the lower half (1100–1600 px) empty while the cards were crammed at the top → spread the main objects across 550–1500 px, captions at 1690–1700.
- Crumpled-paper particles flew over the question sticker and the 1–5 buttons → particles must leave the frame before the next sticker appears.
- Advent reel: a highlight disappeared before the voice finished the line («…и всю рамку») → keep each highlight on screen until the next one starts.
- 2026-12-06: both send_later publishes again needed the owner live; «5 стадий» slipped from 12:00 to 18:05 and went out together with «Задача» (two reels at once split reach). Fix for next runs: schedule send_later as a REMINDER that pings the owner at the slot and publishes only after his reply in chat; never pre-schedule direct publishes.

## 2026-12-07
- Higgsfield: a second batch of 8 TTS jobs sent while the first was still running → 1 job rejected («max 8 concurrent»). Fix: wait for a batch (jobs_wait) before sending the next; resubmit rejected lines.
- Long-video mix (pyrmix.py) was OOM-killed (exit 137) while the 1080p render ran in parallel (7 GB RAM) → run the mix only after video.mjs finishes.
- First YouTube encode was 100.6 MB (limit 100) → for ~7 min use 2-pass x264 at 1550 kbps (got 97 MB).
- Contact sheet of the long video: chapter cards overlapped line titles at chapter starts → titles shift down while a chapter card is on screen; a tiny Gur and a big Gur were on screen together → one Gur per shot; compass label «В» hid behind Gur; rope pullers floated in the sky → put people on the ground/platform. Always check 40+ points on hsheet.sh (new script for 16:9 sheets).
- Reels: lower half empty in the first drafts (memo grid, gift stack too small) → scale the hero object to fill 550–1500 px.
- 2026-12-07: after the owner's «да» the 4 slots were set as send_later REMINDERS (ping the owner, publish after his reply), per the 12-06 fix — not direct unattended publishes.
- 2026-12-07 (владелец): новый формат рилсов — светящиеся человечки без голоса, английские подписи (PLAYBOOK «Instagram v2»); рилсы публикуются без вопроса. Первые два: films/disc, films/money. На контакт-листе нашёл и исправил: город рисовался поверх всей комнаты (окно без clip), теги героев наезжали друг на друга и на титры, ценники покупок накладывались друг на друга (держать на экране ≤ 1 с), нижняя треть кадра пустовала (земля на 1640 px, герои крупнее).
- 2026-12-07 (владелец): суммы в роликах и подписях — в долларах, не в тенге. Рилс «Тратить или копить» перерендерен в $ (,000 зарплата, 00/мес → $40,969).

## 2026-12-08
- Contact sheet caught: hero «sitting» in mid-air (phone/sit pose without a seat) → always draw a seat/curb/sofa under sit poses; tags of two heroes collided when one ran in (give the runner a higher tag); real-friend tag clipped at the split-screen edge (clamp tag x ≥ 175 inside a 540 px half); the stickman stood inside the car (car .8 scale, hero x 80); chart line ran through the hero tag (chart 900–1170 px, tag lower); two climbers' tags overlapped at the mountain foot (start them 140 px apart).
- Lower third empty on road scenes → put the scene caption at 1760 px instead of 520.
- New in stick.js: car(), snow(), balloon(), umbrella(), pullBar(), poses hang/box/selfie; hangAt() helper in films/excuses for pull-ups.
- Slots 12:00/18:00 on 08.12 were already taken by the 07.12 reels → today's 3 reels went to 08.12 21:00, 09.12 12:00, 09.12 18:00 (next free). Tomorrow's free slots start at 09.12 21:00.
- YouTube (разбор 08.12 по просьбе владельца): канал «Mr.Nursultan», 1 390 подписчиков, но 1 412 из 1 431 просмотра — от одного клипа из фильма (сент.); подписчики не смотрят историю. 07.12 пирамиды вышли ДВАЖДЫ (5KeGfQZQaa0 и LOTbIUxEf0w) — дубль скрыт; 3 Shorts лежали private с 06.12 — поставлены publish_at 08.12 19:00, 09.12 19:00, 10.12 12:00 со ссылкой на LOTbIUxEf0w. Правило: перед загрузкой проверять, нет ли уже такого видео на канале (get_data video_title за 7 дней); Shorts к каждому длинному ролику ставить publish_at сразу при загрузке, по одному в день; Shorts — главный источник трафика (35 из 57 просмотров за 30 дней). Своих обложек нет без youtube.com/verify — владелец должен подтвердить канал.

## 2026-12-09
- Stickman reels (08.12) got shares but 0 comments with only «COMMENT 1 OR 2» → final card now also asks one concrete number question (books in 2026 / real-life level 1–99 / $ on gifts), caption asks the same number.
- Contact sheets caught: raised arms in cheer pose hit the tag above (lift tag 150–190 px when cheering); a TV behind the hero covered his tag; bookshelf behind HUD chips (add dark HUD box); empty middle on final cards (add chips ~770 px); gift bags under the bottom caption (keep props ≤ 1700 px); slump pose read as crawling (use sad); doom-scroll feed over the tag; «= 36 BOOKS» text touching cheering hands.
- stickmix: `alarm` event without `until` → KeyError; there is no `tick` event (use `tap`).
- Container rebooted mid-render of the long video (render lost at ~90%) → long videos render with studio/scripts/chunkrender.mjs (30 s chunks, resumes after a crash).
- This ffmpeg has no drawtext filter → overlay text on Shorts as a PIL PNG layer (films/titanic/shorts.sh).
- After loudnorm + AAC the peak was −0.6 dBTP → limiter 0.7 gives −1.7. For 8.3 min: ~1393 kbps video + 160k audio = 97.8 MB.
- Two heavy jobs in parallel (reels + long video) on 2 CPUs worked with `flock /tmp/render.lock` around every render/mix/encode.
- Untracked big outputs (out/, films/*/out) → added to .gitignore.
- Windsor free plan: only 1 YouTube upload per day (resets at midnight PT = 13:00 Almaty). The 3 Titanic Shorts were refused after the long video → scheduled as one send_later upload a day at 13:30 (10.12, 13.12, 14.12), skipping Mon/Wed/Fri when the long video takes the day's upload. Plan Shorts this way from now on, or the owner upgrades Windsor (Basic = 100/day).
- After the owner's «да» on YouTube while he was in the chat, uploaded at once as private + publish_at 19:00 instead of an unattended send_later (those got blocked before).

## 2026-12-10
- Contact sheets caught: office monitors covered both heroes' heads (desks moved to the frame edges, heroes in front); light snow ground (#CCD6E6) ate the white bottom caption → snow ground #5A6680; bookshelf behind the left HUD counters (dark box behind counters); «COFFEE» neon drawn between the heroes on the final card (removed); empty right middle in the raise split-screen (added «AUTO-INVEST +$1,000/MO» mirror of the left bills); «FINISHED.» unreadable on the red track (qcard plate); long final question auto-shrank to 36 px → split into two 46 px lines.
- Stickman reels got 0 comments 7 times in a row → hook question plate from frame 0 (qcard() in stick.js), heroes tagged with their number («1 · LATTE») from the start.
- New in stick.js: cafe(), office(), desk(), cup(), thermos(), steam(), chartLine(), qcard(); poses drink, holdCup, carry. Renders take ~45 s each (render+mix), 3 reels incl. QA ≈ 10 min.
- Free slots: 10.12 12:00/18:00 were taken by 09.12 reels → today's reels went to 10.12 21:00, 11.12 12:00, 11.12 18:00. Next free slot: 11.12 21:00.

## 2026-12-12
- **5 рилсов не вышли (10.12 12:00 — 11.12 18:00)**: send_later-напоминания «сработали» (last_run SUCCEEDED = только доставка в старую сессию), но публикации не было и ни одного уведомления владельцу. 09.12 из той же сессии работало. Причина не видна (сессия не проснулась/контейнер). Исправление: каждый запуск сверять Windsor get_action_history с state/published.md и сразу писать владельцу о невышедших; в send_later — проверка «ещё не публиковали» перед publish. Владельцу отправлен push с просьбой «публикуй пропущенные». Предложение на будущее: если сорвётся снова — публиковать прямо во время утреннего запуска ближайший слот и/или просить владельца держать чат открытым.
- 11.12 не было ежедневного запуска (последний коммит 10.12) — заметить по git log, свободные слоты считать от published.md.
- Контакт-листы поймали: пустая середина в сцене с кроватями (добавил окна со снегом), qcard «TOO COLD» по центру легла на обе половины (заменил на chip в своей половине), белые подписи на красной дорожке стадиона (qcard-плашки), декоративные кружки вылезали за края карточек «Wrapped» (clip по roundRect), теги героев на голове при y=1700 и s=115 (тег на ≈1300), подписи-значения на графике налезали на линии (вынес в легенду над графиком), герой шёл сквозь свою банку, колени сидящего — в банке (развёл по x).
- Новые приёмы: карточки «Wrapped» (card() в films/wrapped), фейерверк firework(), клуб с диско-шаром party(), закат над морем sunset(), трость cane(), окно со снегом win(), дверь door() — при повторном использовании перенести в stick.js.

## 2026-12-13
- Слоты 13.12 12/18/21 и 14.12 12:00 уже заняты историческими рилсами из другого чата владельца (отдельные запланированные задачи «instagram: …», их не было в published.md) → перед выбором слотов смотреть list_triggers (enabled, one-shot), не только published.md. Сегодняшние рилсы: 14.12 18:00, 14.12 21:00, 15.12 12:00. Следующий свободный слот: 15.12 18:00.
- «Денежные итоги» (Wrapped-карточки) набрали 30 просмотров против ~1300 у соседних → не копировать узнаваемые чужие форматы-шаблоны.
- Контакт-листы поймали: в загадке «+1 отжимание» счётчик TOTAL раскрывал ответ 465 до развязки (заменил на «TOTAL ?»); чипы «+50%» налезали на тег героя при cheer (чипы внутрь HUD, 1045 px); фейерверк поверх суммы; герой на лестнице упирался в флаг и чип «$1,000» (флаг на последнюю широкую ступень, чип в сторону); в сцене 2 «TOMORROW» чип возраста перекрывался фоном половин (рисовать divider/age ПОСЛЕ clipL/clipR); уведомление на телефоне вылезало за середину (шрифт 28); верх календаря «TOMORROW» не влезал (calendarPage теперь ужимает шрифт); разметка дороги на 1800 px резала нижнюю подпись (подпись на 1858); пустая середина хука «+1 отжимание» (добавил карточку правила «DAY 1 = 1 · DAY 2 = 2 · …»).
- Новое в stick.js: firework (перенесён из wrapped), bubble(), calendarPage(), guitar(), candles(), mat(), stickyNote(), позы strum и pushUp (планка: u 0 вверх, 1 вниз).
- YouTube-аудит (13.12, по просьбе владельца): 96% просмотров канала — лента Shorts (2492 из 2595 за 28 дн.), подписчики дали 2 просмотра из 1390 («мёртвые» с времён клипа/фитнеса). Длинные видео 1–7 просмотров. 3 Shorts к «Титанику» так и не загрузились (лимит Windsor 1/день + невыполненные send_later), поэтому длинное видео осталось без трафика. Исправление: каждый запуск сверять YouTube get_action_history с published.md; к каждому длинному видео — Shorts по одному в день (слоты 13:30, без пересечения с задачами «youtube: …» из другого чата); владельцу напоминать ставить «Связанное видео» в Studio. Настройки видео в порядке (public, не для детей, без возрастных ограничений, Education).
- 13.12 по «да» владельца обновлены SEO-названия/описания/теги: ULxbzdGhDrc → «Почему утонул Титаник? 3 шанса спасти корабль (1912)», LOTbIUxEf0w → «Как построили пирамиды Египта? Не рабы и не пришельцы». Правило: название начинается с реального поискового запроса.
- 13.12 канал подтверждён по телефону → свои обложки работают через Windsor update_video_thumbnail. Поставлены: Титаник ← media-20261209/thumb_A.jpg («37 СЕКУНД»), Пирамиды ← media-20261207/thumb_A.jpg («КАК?!»). Правило: к каждому длинному видео сразу ставить обложку A после загрузки. Ждём: переименование канала в PastSpark.

## 2026-12-14
- Слоты: задачи «instagram: emu / posylka / kamen» из другого чата стоят на те же минуты, что наши crash (14.12 18:00), pushup (14.12 21:00), tomorrow (15.12 12:00) — 13.12 я смотрел только первую страницу list_triggers. Исправление: листать list_triggers до has_more=false и сверять по next_run_at (UTC+5). Владельцу сообщено, без его слова не переносил. Новые рилсы — 16.12.
- Помпеи, контакт-лист: колонна извержения уходила за верх кадра (vista: вулкан на 860 px, масштаб .75, колонна ×.68), плашка-хук закрывала вулкан (перенёс вниз, на 975 px), пемза 2,5 м засыпала дома целиком (масштаб 45 px/м), ошибка PAL['sunset'] ломала рендер (своя палитра — только через sky2). Обложка B со «слепком» не читалась → заменил на «каменный дождь».
- Рилсы: подпись «DAY 20» появлялась на 14-м дне (тайминг по дню), портье «висел» в воздухе (поставил на дальний пол 1340 px), менеджер стоял на стойке (рисовать фигуру ДО стойки), тег «1» в лифте налезал на HUD (лифт до 780 px), тег «2,732 KM» уходил за край (clamp x ≤ 860), подписи «+$1» налезали на тег портье.
- Длинное видео 6:44 отрисовалось за ~7,5 мин (chunkrender, 2 воркера), 2-проходный x264 1760 kbps = 97,7 МБ. Перевод субтитров на 6 языков отдал субагенту — ≈2 мин. Обложки — studio/films/pompeii/thumbs.mjs (window.THUMBF).
- Новое: studio/films/stick-common/kit.js (dim, ground, divider, big, hud, flashCut, coin, cashStack, money) — общие помощники рилсов, не копировать их в каждый film.js.
- 14.12 (владелец): «мы договаривались, что публикации будут на историческую тему в стиле стикмен» — этого правила не было ни в PLAYBOOK, ни в памяти (договорённость из другого чата), и я сделал 3 рилса на общие темы. Исправил: переделал на 3 исторических стикмена (mile 1954, pizza 2010, truce 1914) на те же слоты 16.12 и записал правило «ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-14)» в начало PLAYBOOK. Урок: решения владельца из других чатов сразу переносить в PLAYBOOK.
- Факт-чек рилсов: «пиццу съели за час» и «пик $63 000 в 2022» — непроверенное/спорное → убрал; цену BTC подаю как допущение «IF 1 ₿ = $60,000».
- 14.12 (владелец, скрины исторических рилсов другого чата): нужен мультстиль с ГОЛОСОМ (круглые чёрные головы, русские титры), древняя история; каждый день новые непохожие темы. Сделал библиотеку studio/films/hist-common (hist.js, mkdata.py) и 3 рилса h_eratos/h_coins/h_sparta — владелец: «мне это нравится, продолжай». Правило в PLAYBOOK. Урок: при смене формата сначала просить пример (скрин/ссылку), а не гадать трижды.
- 14.12 (владелец): длинные видео 8–12 мин, без интерактива, один ролик в день публикации; темы — из его идей (план в state/next_youtube.md). Утренний «Помпеи» 6:44 был короче и с викторинами → пересобрал «3 роковые ошибки» (8:03) за ~1,5 ч: переиспользовал 34 фразы озвучки и все сцены, озвучил 22 новые, сцены новых фраз — newScene() в studio/films/pompeii2/film.js, субтитры — srt2.py (строки по id). Урок: длительность ≥ 8 мин проверять ДО рендера (events.json dur).
- 14.12 в 18:00 вышли ДВА рилса почти одновременно: наш «+50% и −50%» (send_later) и «Война с эму» (18:02, задача из другого чата, создана после нашего планирования); плюс «Эратосфен» 16:41 вне графика → 5 рилсов за день. Исправление: перед каждым send_later-публикованием сверять get_action_history за последний час; если слот уже занят — сдвигать на +1 ч и сообщать владельцу; владельцу предложить один общий график для обоих чатов.

## 2026-12-15
- Промпт задачи всё ещё просит «человечки без слов», но PLAYBOOK (ПРИОРИТЕТ ВЛАДЕЛЬЦА 14.12) их отменил → сделал 3 исторических рилса с голосом (h_antik, h_colos, h_wall). Приоритет PLAYBOOK над текстом задачи. Владельцу предложено обновить текст задачи.
- Слоты: 15.12 заняты задачами другого чата (kamen/pomidor/bashnya), 16.12 — нашими h_eratos/h_coins/h_sparta → сегодняшние на 17.12 12/18/21 (list_triggers пролистан до конца: на 17.12 у другого чата только YouTube 17:00).
- Нашёл риск дубля: «Эратосфен» уже вышел 14.12 16:41 (выложен вручную, не через Windsor), а задача h_eratos 16.12 12:00 проверяет только историю Windsor → опубликует повторно. Задачу не трогал (без слова владельца), спросил его. Правило: перед постановкой сверять тему и с get_data media_caption, не только с get_action_history.
- Факт-чек: число шестерёнок Антикитерского механизма в источниках расходится (27 видно на рентгене / ≈30) → в ролике «около тридцати». Время на дне «почти 2 000 лет» (корабль ≈ I в. до н. э., найден 1900–1901).
- Контакт-листы поймали: сабтайтл хука появлялся только с 0,3 с (pop(t,0)=0 на кадре 0) → sub со старта −0,3; цитата «Стену я не увидел» лежала на голове космонавта (цитата наверх, космонавт вниз-влево); карта стены была мелкой, низ кадра пустой (карта 980×820, линия толще); камень в хуке мелкий (масштаб 1,3); пустое дно в сцене ловцов губок (добавил песок, губки, амфору). Новые функции: gear(), amphora(), statue(), device() в h_antik; colo() фасад Колизея с прорисовкой снизу вверх; earth(), stamp(), capsule(), astro() в h_wall — при повторе перенести в hist.js.

## 2026-12-16
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы с голосом, приоритет 14.12). Рилсы на 18.12 (16 и 17.12 заняты нашими h_*; list_triggers пролистан до конца, задач «instagram: …» другого чата на 18.12 нет).
- Higgsfield: максимум 8 одновременных задач — batch из 12 частично падает «Rate limit… 8 concurrent». Отправлять пачками по 8 и ждать jobs_wait; ссылки mp3 содержат время генерации, поэтому сразу записывать result_url в файл (studio/films/concrete/vo_urls.txt).
- Длинное видео по черновику агента получилось бы 12,5 мин (701 с голоса при темпе 1.08) → вырезал 6 фраз (16, 26, 51, 54, 66, 77) и темп 1.10 → 11:48. Правило: считать длительность голоса ДО монтажа сцен, цель ≈ 600–650 с голоса.
- Контакт-листы рилсов поймали: большой палец руки-счёта перекрывал цифры на фалангах (заменил на красное кольцо-указатель), большой палец второй руки висел отдельно от ладони, мешки с зерном «плавали» на линии горизонта, штамп «ПЕРВАЯ В ЗАПИСЯХ» терялся на фоне храма (кремовая подложка), конь и всадник слишком мелкие. Длинное видео: разрез купола Пантеона на светлом фоне не читался (тёмный фон), «CaCO₃» — нет глифа ₃ в шрифте Russo (пишу CaCO3).
- Агент-сценарист + агент-переводчик параллельно с рендером сэкономили ≈ 30 мин; сценарий длинного видео — в studio/films/concrete/plan.md (факты и источники).
- Риск дубля Эратосфена (16.12 12:00, вручную выложен 14.12) — задача осталась включённой, владелец не ответил; без его слова не отключал.

## 2026-12-16
- Задача публикации h_eratos (12:00) не сверялась с пометкой «владелец уже выложил вручную» в published.md → вышел дубль Эратосфена (18079793813784520). Правило: задача публикации перед постом читает строку в published.md; при пометке «дубль/спросить» — не публиковать, а писать владельцу.

## 2026-12-17
- Промпт задачи опять просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы с голосом). Слоты 17 и 18.12 заняты нашими → рилсы на 19.12 12/18/21 (list_triggers пролистан до конца: у другого чата на 19.12 только YouTube Shorts voina38 в 17:00).
- Higgsfield: одна фраза висела в «queued» 15+ мин, остальные готовы за секунды → не ждать: через 5 мин отправлять ту же фразу заново, старую задачу игнорировать.
- Контакт-листы поймали: колпак Золотого человека влезал в заголовок (фигура ниже/меньше), чип «КУРГАН ИССЫК» на головах копателей (наверх, в небо), счётчик налезал на голову археолога и сам археолог СТОЯЛ НА СТОЛЕ (рисовать человека до стола, ноги на полу), грива коня из коричневых овалов читалась как пятна жирафа (сплошная полоса гривы, голова крупнее), «КОНСУЛ?» закрывал глаза Калигулы (пузырь выше), Ганнибал перекрывал карту и подпись «КАРФАГЕН» (убрал фигуру с карты), маршрут начинался из Карфагена, а поход шёл из Испании (маршрут Испания → Альпы → Рим), римляне налезали на слона у Требии (разнёс по x).
- Новое: в h_horse — horse() с гривой/попоной/ошейником/венком, stamp() «МИФ!», bubble(); в h_eleph — eleph() (хобот, бивень, уши, снег на спине), snowfall(); в h_gold — goldMan() (бляшки, колпак), counter() со скрытым «? ? ?». При повторном использовании перенести в hist.js.

## 2026-12-18 (вечер)
- Все три send_later этой сессии на 18.12 (12:00, 18:00, 21:00) доставлены в сессию одновременно только в 21:00 (сессия «спала»). Опубликовал вовремя только h_sixty; h_road и h_strike не стал выкладывать пачкой (правило 2 ч), пометил в published.md «ПОСТАВИТЬ в ближайший свободный слот». 19–21.12 заняты (наши h_gold/h_horse/h_eleph + задачи другого чата ananas/medved/spichki/lastik/morkov). Урок: send_later в persist-сессию ненадёжен; задачи другого чата (create_trigger без persist_session, свежая сессия) срабатывают вовремя — для публикаций лучше create_trigger со standalone-промптом.

## 2026-12-19
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы с голосом). Субботa — без YouTube.
- Попытка поставить публикации через create_trigger (свежая сессия, надёжнее persist send_later после сбоя 18.12) — заблокирована авто-режимом («Scheduled Task Write»). Вернулся к send_later, как в промпте. Если send_later снова опоздает — просить владельца разрешить create_trigger или держать чат открытым.
- Слоты: 19.12 — наши h_gold/h_horse/h_eleph, 20–21.12 18:00 — задачи другого чата. Перенёс h_road → 21.12 21:00, h_strike → 22.12 12:00; новые — 22.12 18/21, 23.12 12. Очередь растёт: делать по 3 в день имеет смысл, только пока другой чат не занимает слоты; иначе 1–2 рилса.
- Контакт-листы поймали: в хуке мамонт заходил из-за края только к 2 с (теперь в кадре с 0 с, крупнее), кнопки МИФ/ПРАВДА лежали на мамонте (подняты), в stamp() передал число вместо текста — на финале висела «1» вместо «ПРАВДА!», чип подсказки появлялся с 0,3 с (pop с −0,3), чипы-ингредиенты налезали на верх купола (купол ниже, чипы плотнее), финальный «А ТЫ УГАДАЛ?» на куполе (купол выше), чип «ВЫСОКАЯ СТЕНА» обрезан краем.
- Новое: mammoth(), pyramid(k) — растущая пирамида, aurora(), stamp(text) в h_mammoth; shell() (мурекс), balance() весы, bar() слиток, jar(), vat(), stinkWaves() в h_purple; dome(k, cut) яхчал в разрезе, thermo(), heat(), dunes(), iceBlock() в h_ice. При повторе — перенести в hist.js.

## 2026-12-20
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы с голосом). Воскресенье — без YouTube.
- Слоты: 20–22.12 и 23.12 12:00 заняты (другой чат + наши) → новые на 23.12 18/21 и 24.12 12 (list_triggers пролистан до конца, IG-задач другого чата на 23–24.12 нет).
- Удаление старой ветки media-20261205: и `git push --delete`, и `gh api DELETE refs` отклоняются прокси (обрыв / 403). Ветку оставил; владельцу сообщено. Если повторится — удалять вручную на GitHub.
- Контакт-листы поймали: варианты ответа в хуке появлялись только на 4–6 с (перенёс на 1,0/1,4/1,8 с), чипы «5 000? 20 000? 50 000?» налезали друг на друга (шире расставил, шрифт 54), факел перекрывал субтитр внизу (поднят), вход в пещеру был полностью тёмным (свет стены от 0,45), ящик с товаром закрывал голову слуги (на землю рядом), бегуны на финале налезали на титр (заменил на венок), бегуны на стадионе слипались (разнёс по y).
- Новое: wall()/torch()/pig()/hunter()/hand() (трафарет ладони) в h_cave; tablet() клинопись, ziggurat(), palm(), boat(), crate(), ingot(), bubble(), stamp() в h_nasir; wreath(), oliveTree(), track(), pot() в h_olymp. При повторе — перенести в hist.js.
- Higgsfield: 18 фраз тремя пачками (8+8+2) — все готовы за секунды. Баланс до генерации 111 кредитов — близко к порогу 100, владельцу сообщено.

## 2026-12-21
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы с голосом).
- **Кредиты Higgsfield кончились**: 105,4 → 99,5. На последней пачке одна фраза отклонена «Out of credits on ultra (monthly) plan», хотя balance показывал 99,5; кроме того, это ниже порога PLAYBOOK (100) → генерацию остановил. Длинный ролик «Арал» без озвучки не собрать (≈25 кредитов). Правило: в начале YouTube-дня считать кредиты на весь день и предупреждать владельца заранее, когда < 130.
- Пропавшую фразу рилса «Голубь» заменил немой сценой-титром на 3 с (тихий vo/1.wav + чипы «ИТАЛИЯ · ОКТЯБРЬ 1943», «БРИТАНЦЫ ЗАНЯЛИ ДЕРЕВНЮ») — темп даже лучше, экономит кредиты.
- «Римский бетон» (пакет 16.12) на канале не найден → на сегодня 19:00 предложен он; без него Shorts 25 и 28.12 не выйдут.
- Дневной запуск 18.12 не сделал длинное видео (Арал) — перенесено; сценарий готов: studio/films/aral.
- Контакт-листы поймали: каска закрывала глаза солдат (каска выше на .09·s), хвост голубя на лице солдата, хвост самолёта обрезан, штамп «НИ ДНЯ НЕ ПРОПАЛО» за Петром, большое число налезало на строку с вычитанием, кувшин закрывал струю, монета стартовала под плашкой.
- Свежая сессия: для mkdata.py нужны soundfile и scipy в системном Python → добавлено в setup.sh.
- Новое: hist-common/kit.js — stamp, bubble, rr, txt, snowfall, firework, tree, wrap (переходы), baseEvents; импортировать, не копировать. В фильмах: machine() автомат в разрезе, page() календарь, izba/church/garland/tricorne, pigeon/plane/village/brodie.
- Удаление media-20261206 снова отклонено прокси (как 20.12 с 20261205) — удалить вручную на GitHub.

## 2026-12-22
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы). Вторник — без YouTube.
- **Кредитов Higgsfield нет (99,52, ниже порога 100; 21.12 «Out of credits»)** → голос не генерировал. Сделал 3 исторических рилса БЕЗ ГОЛОСА: титры-история + синт/джаз-музыка + звуки (новое: hist-common/silent.py пишет тихие vo/*.wav и data.js; события 'voice' отфильтрованы, чтобы музыка не приглушалась). Владельцу сообщено: нужно пополнить кредиты, иначе завтра опять без голоса.
- ffmpeg из imageio_ffmpeg в свежем образе оказался заглушкой на системный 6.1 → mux.sh падал («needs ffmpeg 7»), build.sh выходил с кодом 1 после «mix ok». Исправление: скачал wheel imageio-ffmpeg (pip download) и взял настоящий статический ffmpeg 9; setup.sh теперь делает это сам, если версия < 7.
- psymix печатает «voice nan» без голоса — это только лог, микс нормальный.
- Контакт-листы поймали: пузырь «В ПАРИЖ — НЕЛЬЗЯ!» без говорящего (заменил на свиток-указ с печатью), кнопка «ПИРАМИДАМ» налезала на кружок с цифрой (шрифт 44 для длинных слов), чип «ПИРАМИДЕ УЖЕ ≈ 2 500 ЛЕТ» обрезан правым краем (по центру), рабочие уезжали за край кадра (короче путь), таймлайн −3700…2026 слепил ботинок/Стоунхендж/пирамиду в кучу у левого края (заменил на полосы-сравнение возраста), подписи справа от полос обрезались (полосы короче, ≤ 560 px), осколки кувшина лежали на ботинке (гаснут при раскрытии).
- Удаление media-20261205/06/07 снова оборвано прокси — удалить вручную на GitHub.

## 2026-12-23
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы). Среда — YouTube-день, но **кредитов Higgsfield по-прежнему 99,52** → длинное видео без озвучки не собрать, не делал; рилсы снова БЕЗ голоса (silent.py + jazz/synth).
- Темы выбрал по данным 5 дней: бытовой предмет/еда/животное (ластик, морковь, зажигалка) 1 400–1 800 против 130–340 у «школьной» древности → сегодня ёлочный шар, кармашек джинсов, жвачка 10 000 лет; три разных приёма (число / слово по буквам / выбор 1-2-3).
- Контакт-листы поймали: подпись «1848» на таймлайне видна раньше своего шарика (текст рисовать только после pop), пустая середина кадра-ответа (крупный шар внизу + штамп-сравнение «старше Эйфелевой башни на 41 год»), кружки «1» и «2» на кармашках джинсов слиплись (2 и 3 ниже, y +330), горняк у края кадра (крупнее, ближе к центру), чип «НАШЛИ 115 КУСОЧКОВ» лежал на теле героя и обрезался краем (вниз, по центру), дети налезали на штамп «2 — ДЕТИ!» (дети мельче, штамп выше).
- Шелл: обратная кавычка в grep внутри heredoc-команды сломала весь bash-вызов → правки JS делать python-скриптом из файла.
- Удаление media-20261205…08 снова 403 от прокси (политика, не сбой) → не повторять, удалить вручную на GitHub.

## 2026-12-24
- Промпт задачи снова просил «человечков без слов» — делал по PLAYBOOK (исторические рилсы). Четверг — без YouTube. Кредитов Higgsfield всё ещё 99,52 → рилсы БЕЗ голоса (silent.py + jazz/synth).
- Слоты: 24–27.12 12:00 заняты нашими → новые на 27.12 18/21 и 28.12 12. IG-задач другого чата после 21.12 нет (list_triggers пролистан, 2 страницы). YT-задачи другого чата в 17:00 Алматы — другая платформа, правило 2 ч применял только к IG.
- Контакт-листы поймали: «?» хука налезал на крест над колбасой (сдвинут), лист «СЕКРЕТ» закрывал голову второго героя (поднят над ним), рак налезал на подпись «РАКОВЫЕ ШЕЙКИ» (мельче, левее), стрелка курица→колбаса вела в пустоту и сцена была пустой слева (вертикальная раскладка по центру), чип «ВОДА С КОШАЧЬЕЙ МЯТОЙ» обрезан правым краем, полки магазина под заголовком (опущены), чип INK-на-INK превратился в чёрную полосу без текста (цвет CREAM), голова героя закрывала чип «ЧАЩЕ — КОСТИ ЛОШАДИ» (герой ниже и мельче), белый прямоугольник «снега» у ног (сугробы-дуги).
- Вспышка фотоаппарата сначала была белой заливкой всего кадра каждые 0,5 с — мигание всего экрана неприятно (и риск для чувствительных зрителей) → только локальное свечение у камеры.
- Непроверенный факт («рябчик ≈ 400 г») вырезал до рендера — в ролик идёт только то, что нашёл в источниках.
- Удаление media-20261205…09 не пробовал (прокси 403 по политике, см. 20–23.12) — удалить вручную на GitHub.
- 24.12 вечер: владелец попросил выложить 6 новогодних рилсов в Instagram и YouTube до конца дня. Instagram — все 6 вышли сразу подряд (по его прямой просьбе, правило «2 часа» отменено им для этого раза). YouTube — отказ Windsor: бесплатный план = 1 загрузка в день на всю команду, и её уже занял ролик другого чата в 17:00. Урок: перед обещанием «выложу в YouTube» проверять get_action_history за сутки; для пачки Shorts нужен платный план Windsor (до 100/день) или ручная загрузка.
- Ожидание сборки через `pgrep -f "build.sh X"` внутри `sh -c '…'` находит само себя → вечный цикл. Ждать по PID или запускать сборки последовательно в одном фоне.

## 2026-12-25
- С сегодня — только YouTube Shorts (3 в день, без интерактива), Instagram ведёт владелец. Кредиты Higgsfield снова есть (5 602) → все 3 Shorts с голосом + озвучено длинное видео «Арал» (70 фраз).
- Новое: hist-common/kit.js wrapLoop() — бесшовная петля: последние 0,7 с плавно переходят в точный кадр 0 (кадр 0 рендерится в offscreen-канвас через init()), без затемнения в конце. Проверка стыка: последний кадр mp4 vs первый — совпадают.
- Контакт-листы поймали: господин в хуке входил из-за края и в кадре 0 был почти не виден (старт x 1010 вместо 1150), колпак-пилеус «висел» над титром до падения (не рисовать при k=0), пустая сцена жребия (добавлены раб и господин по бокам, жетон ×2), лампочка в руке Джонсона закрывала цилиндр (рука в сторону), огонь на ёлке — жёлтые пятна (краснее), штамп «1 ЯНВАРЯ — ВЫХОДНОЙ!» на дате указа (выше), остров Возрождения в «Арале» разрастался на полкарты (масштаб 2,4 вместо 4).
- Факт-чек до рендера: в «Арале» счётчик «66 000 км²» — точного числа нет в источниках (64 500…70 000) → «60 000+ км²»; пришлось перезапустить рендер (потеря 2 мин). Правило: числа на экране сверять с plan.md «Факты и оговорки» ДО рендера.
- Память: 6 воркеров рендера 1920×1080 + параллельный микс (aramix.py) → ядро убило микс (8 ГБ на всё). Микс запускать после рендера.
- Лимит Windsor 1 загрузка YouTube/сутки (сброс 13:00 Алматы) никуда не делся: из 3 Shorts в день реально выйдет 1, остальные будут переноситься. Задачи другого чата «youtube: …» (17:00) тоже борются за этот слот. Владельцу сказано.
- Удаление веток media-* старше 14 дней: прокси 403 (политика, gh api тоже) — не повторять; ветки 20261209/14/16 ещё нужны задачам публикации.
- 1 января (СССР): точного года «с 1930» в открытых источниках не нашёл (gw2ru: «с 1929 выходные отменили») → в ролике «в конце двадцатых».

## 2026-12-26
- Суббота — без длинного видео. Кредиты Higgsfield 5 285 → все 3 Shorts с голосом (20 фраз, три пачки 8+8+5, всё готово за секунды).
- Контакт-листы поймали: в хуке «445» катящаяся последняя цифра счётчика рисовала обрезанную «4» и «_» (убрал прокрутку, целые числа), листки «+дни» летали поверх римлянина и счётчика (теперь вылетают из ящика «ДНИ» справа), подписи «+23» и «+67» налезали друг на друга (одна над полосой, другая под); в «открытке» художник стоял на Коуле (развёл по краям), цитата надписи обрезалась краями (две строки-чипа), шесты плакатов проходили через головы протестующих (шест сбоку, рисовать до фигуры); в «колоколе» луна стояла в заголовке («107 + 1)» — луну ниже), верх колокола прятался под крышей (колокол ниже), «страсти» тёмно-фиолетовые на тёмном небе не читались (светлее + свечение), чип INK-на-INK «ДЗЕН-ХРАМЫ» — чёрная плашка без текста (тот же промах, что 24.12! цвет чипа никогда не INK).
- Анализ: формат «за 20 секунд» не гарантия — «Гибель Помпей за 20 секунд» 52 % против пирамиды 92 %. Записал в learnings: важен постоянно меняющийся крупный объект в центре.
- Слоты: сегодня свободного нет (16:00 ближе 90 мин к «kamen» 17:00 другого чата) → 27.12 21:00, 28.12 16:00, 28.12 18:30. Лимит Windsor 1/сутки делает 3 Shorts в день невозможными — очередь ≈ 2 недели; владельцу сказано ещё раз.
- Удаление старых media-* не пробовал: прокси отвечает 403 по политике (20–25.12) — удалить вручную на GitHub (20261205…20261212).

## 2026-12-27
- Воскресенье — без длинного видео. Кредиты Higgsfield 5 280 → 21 фраза (пачки 8+8+5), всё за секунды.
- Windsor get_data youtube → «дневная квота YouTube API Windsor исчерпана» (сброс 13:00 Алматы). Анализ сделан по вчерашним данным. Правило: если квота кончилась — не ждать, опираться на learnings.md; завтра брать статистику первым шагом.
- Локальный main был старым (5ad7d66), а HEAD — свежий detached a2913bf; `git fetch` в этой неполной копии висит > 2 мин. Решение: `git ls-remote origin main` → `git reset --hard <sha>` на main, media-ветку пушить из отдельного `git init` в scratch.
- Контакт-листы поймали: в хуке «Вавилона» жрец «бил» рукой назад (у man() + это вперёд, − назад; для dir −1 то же) и рука закрывала его лицо; царь от удара падал НА жреца (наклон −); корона улетала за спину жреца (рисовать после него); корона в руках жреца выглядела как его шапка (ниже); надпись «ХРАМ МАРДУКА» обрезана краем; в «Шаре» знак-запрет закрывал сам шар (перенёс на салюты), «1908» налезал на титр «1907»; в «Шотландии» венок прятался за пастором (вынес в центр крупно), чип «ГЛАЗГО» на головах зрителей, печать «1640» на слове «ПАРЛАМЕНТ», циферблат в титре, подпись «УГОЛЬ» обрезана краем.
- Эмодзи в txt() (👥 💡) не рисовать — шрифт Montserrat их не содержит; заменил словами.
- Факт-чек: «Рождество запретили на 400 лет» — популярное преувеличение (1640→1958 = 318 лет), источники расходятся о годе выходного (1958 / 1971) → в ролике «меньше 70 лет назад», в описании оба года. Ритуал «тянуть царя за уши» есть только в популярных пересказах — не взял.
- Удаление старых media-* не пробовал (прокси 403 по политике, см. 20–26.12) — удалить вручную на GitHub (20261205…20261213).

## 2026-12-28
- Понедельник — день длинного видео. Кредиты Higgsfield 5 121 → голос для всех Shorts (27 + 8 фраз).
- Windsor get_data youtube → «дневная квота YouTube API исчерпана» уже в 08:00 Алматы (второй день подряд). Анализ — по 25–26.12. Если повторится — просить владельца запустить статистику после 13:00 или поменять время запуска.
- Первая версия текстов дала ролики по 50 с (длиннее цели 25–45 и среднего просмотра 17–31 с) → переписал 8 фраз короче, темп 1,18 → 41–45 с. Правило: ≈ 500–560 знаков на ролик ДО генерации голоса.
- Higgsfield: пачка из 9 сразу после другой → одна фраза «Rate limit: max 8 concurrent» — не повторять пачками > 8 подряд, дождаться jobs_wait.
- Числа в голосе писать словами («тысяча семьсот сорокового»), не цифрами.
- Контакт-листы поймали: в хуке «Ледяного дома» молодожёны в дверях были крошечными (дом 0,82 → 1,0), окна-лампы горели за головами императрицы и стражника (окна ±380 → ±310), луна в титре «НОЧЬ» (ниже), рука шута закрывала лицо (руки в стороны), чип «КНЯЗЬ ГОЛИЦЫН» лежал на шуте (вверх), сцена со столом была пустой и мелкой (наезд 1,3); в «Темзе» поднятые руки толпы перечёркивали лица (руки [2.3, −2.3] вместо [−2.6, −.2]), слон обрезан левым краем, поводырь стоял на хвосте (перенёс к хоботу); в «Нянь» луна в титре, «= ГОД» налезал на субтитры.
- Петля: в финале титр рисовался с pop(t, M) — масштаб отличался от кадра 0 (там pop с −0,3, перелёт 1,06) → «двоение» титра при переходе. Теперь финальный кадр рисуется как кадр 0: title(0, −.3, …).
- Длинное видео «Орда» сделано за один запуск (≈1 ч): сценарий 56 фраз + факты → голос 7 пачек по 8 → сцены на базе aral/head.js (Гур, paper, title, chapterCard) + horde/scenes.js → рендер 1920×1080 5 воркеров ≈10 мин → aramix → finish.sh (97,6 МБ). Рецепт годится и дальше: film.js = head.js + scenes.js.
- Контакт-лист поймал: rider() передавал цвет одежды всаднику И коню (кони были синие) → отдельный o.horse; голова коня смотрела назад (rotate −0,9 → +0,55); всадники и ребёнок в седле были мелкими (s 1,4 → 2,2–2,4).
- Миниатюры: still.mjs не принимает ?thumb → рендер обложек playwright-скриптом (python http.server на ~/lemo-opuscar + toDataURL), /tmp/claude-0/thumb.cjs.
- Субтитры: вместо 8 языков сделал ru + kk + en (казахский важнее для аудитории ≈80 % КЗ).
- Удаление media-20261205 снова оборвано прокси («remote end hung up») — не повторять, удалить вручную на GitHub (20261205…20261213).

## 2026-12-29
- Вторник — без длинного видео. Кредиты Higgsfield 4 800 → 27 фраз (пачки 8+8+8+3), всё за секунды; 500–560 знаков на ролик сразу дали 37–43 с.
- Windsor get_data youtube → квота YouTube API исчерпана в 08:00 третий день подряд. Решение: send_later в этой сессии на 13:10 Алматы (после сброса) — взять статистику и дописать learnings.md.
- Контакт-листы поймали: белая вспышка «затвора» на 0 с засвечивала кадр 0 — а значит и последний кадр петли (вспышку оставил только на 1,1 с); экранные титры-вопросы «А ОРГАН?», «НАРИСОВАТЬ?» (заменил утверждениями — без вопросов даже в титрах); иконки «звезда → вода → урожай», календарь «12×30 + 5» и нижний ряд рамок в финале «снежинки» залезали под караоке-субтитры y=1410 (подняты); штамп «1 ДЕНЬ / 4 ГОДА» лежал на кольце сезонов (перенёс внутрь кольца под счётчик); аппарат «микроскоп + камера» обрезался сверху (ниже, мельче); бумага со стихами закрывала лицо Мора (ниже); певцы из Тироля стартовали за кадром и их головы были под субтитрами (выше, старт в кадре).
- Правило: всё важное держать между 450 и 1350 px по высоте — сверху титр, снизу караоке (1410) и интерфейс Shorts.

## 2026-12-29
- Лимит Windsor YouTube — скользящие 24 ч, а не сброс в 13:00 Алматы: 29.12 в 13:30 загрузку отказали, хотя последняя успешная была 28.12 в 16:00 (21,5 ч назад). Правило: «лимит занят», если успешная загрузка была за последние 24 ч; ставить Shorts не раньше чем через 24 ч после предыдущей успешной загрузки. В новых send_later проверка исправлена.
