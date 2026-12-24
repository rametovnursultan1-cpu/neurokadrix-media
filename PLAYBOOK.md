> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-25) — INSTAGRAM ВЕДЁТ САМ ВЛАДЕЛЕЦ, МЫ ДЕЛАЕМ 3 YOUTUBE SHORTS В ДЕНЬ.** Владелец: «с сегодняшнего дня мы не публикуем видео в инстаграм на автомате, я хочу сам вести инстаграм дальше, публикуй только в ютюб шортс видео на автомате в день по 3 шортс смотри анализируй развивайся, каждый день». Значит: в Instagram ничего не публиковать и рилсы для него не делать (все запланированные публикации рилсов удалены 25.12). Каждый день — 3 новых Shorts, публикуются без вопроса через Windsor upload_video (youtube, account 143385) в свободные слоты 13:30 / 16:00 / 18:30 / 21:00 Алматы, не ближе 90 мин к другим публикациям YouTube. Правила рилсов (исторические истории с озвучкой, хук 0–3 с, качество анимации, проверка фактов, новогодний сезон) теперь относятся к Shorts. Каждый день — анализ статистики Shorts (лучшие/худшие и почему) и хотя бы одно новое улучшение. Лимит Windsor (была 1 загрузка YouTube в сутки) → лишние Shorts переносить на следующий день, не терять.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-24, вечер) — ФОРМАТ НОВОГОДНИХ РИЛСОВ: ИСТОРИЯ С ОЗВУЧКОЙ, БЕЗ ИНТЕРАКТИВА, СИЛЬНЫЙ ХУК.** Владелец: «Интерактивные вопросы убери и добавь озвучку с ElevenLabs», «Обрати внимание на хук в начале видео». Значит: никаких вариантов ответа («1? 7? 20?»), «пиши число», «А ты угадал?», «Ответ» — рилс просто рассказывает историю. Озвучка — Higgsfield text2speech_v2, variant "elevenlabs", voice_id e2a2d2e6-9ed2-59cd-82af-feaa27f8a678, voice_type preset (без variant запрос падает 422), 6–7 фраз, темп 1.07, 35–45 с. ХУК 0–3 с: первая фраза голоса — шокирующее утверждение (≤ 10 слов: «Посреди войны враги пожали руки», «Ребёнок позвонил на секретный военный телефон»); в кадре 0 уже герои и движение, крупный титр ≤ 4 слов с 0 с, звук-удар на 0 с, к 1,0–1,5 с — второе событие (штамп/наезд/тряска/вспышка). Финал — эмоциональная точка или поздравление, не вопрос. В подписи — история, 4–5 хэштегов, «Голос создан компьютером.», без призыва писать число. Мелодии public domain можно играть кодом (psymix событие 'tune': jingle, silent). Образцы: h_elka, h_truce, h_space, h_norad, h_santared, h_snegur.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-24) — НОВОГОДНИЙ СЕЗОН: ВСЕ ЕЖЕДНЕВНЫЕ РИЛСЫ — ИСТОРИИ ПРО РОЖДЕСТВО, НОВЫЙ ГОД И ВСЁ, ЧТО С НИМИ СВЯЗАНО** (ёлка, игрушки, Дед Мороз/Санта, открытки, куранты, салаты, мандарины, подарки, календарь, праздники разных стран и эпох, зимние традиции). Действует, пока владелец не скажет иначе. Анимация кодом — ВЫСШЕГО КАЧЕСТВА: свет и свечение (гирлянды lighter-бленд, glow, боке), движение камеры (наезд/отъезд, тряска на ударах), 3 слоя параллакса, снег/частицы/салют, морфинги (звезда 8→5), живые герои; праздничная музыка — режим `xmas` в psymix (вальс: челеста + пиццикато + бубенцы, мелодия своя). Образец — films/h_elka (запрет ёлки в СССР). Остальные правила (хук-вопрос с вариантами с 0–2 с, ответ в конце, проверка фактов, слоты) — как выше. Темы не повторять: уже было — ёлочный шар (Лауша), 7208 → 1700 (Пётр I), оливье, запрет ёлки в СССР, рождественское перемирие 1914, «Джингл беллс» в космосе 1965, NORAD и Санта 1955, красный Санта и реклама 1931, Снегурочка (сказка → Островский → 1937).

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-14) — РИЛСЫ С ЧЕЛОВЕЧКАМИ ОТМЕНЕНЫ → ИСТОРИЧЕСКИЕ РИЛСЫ.** Владелец: «Такие рилсы в Инстаграм больше не нужны». Рилсы-человечки про мотивацию, дисциплину, финансы, спорт, дружбу больше НЕ делать (раздел «Instagram v2» ниже отменён). Вместо них — ИСТОРИЧЕСКИЕ рилсы в стиле второго чата владельца:
> - Формат: 20–35 с, 1080×1920, русский голос (Higgsfield text2speech_v2, elevenlabs, voice_id e2a2d2e6-9ed2-59cd-82af-feaa27f8a678, preset), анимация кодом (бумажная аппликация, Гур можно), музыка synth (mix.py) или CC BY с атрибуцией. Картинки/видео в Higgsfield не генерировать.
> - Хук 0–3 с: удивительный вопрос с ответом-числом/словом («Сколько платили кошке на почте?», «Армия против птиц. Кто победил?»), ответ — в конце. Каждый факт проверен веб-поиском, легенды называть легендами.
> - Подпись: вопрос + 2–3 строки истории + «Пишите число/слово 👇» + 4–5 хэштегов + «Голос создан компьютером.» (+ атрибуция музыки, если CC). is_ai_generated: true.
> - Темы не повторять: смотреть подписи Instagram за 30 дней (get_data media_caption) и задачи «instagram: …» из второго чата (list_triggers). Уже было: кошки на почте 1868, марафон 1904, война с Занзибаром, монета Веспасиана, люди-будильники, война с эму, Эратосфен, Отрар, яблоки Алматы.
> - Хороший источник: ролики YouTube (длинные видео и Shorts) — вырезать вертикальные 20–35 с и ставить в Instagram.
> - Слоты 12:00/18:00/21:00: сначала list_triggers + get_action_history за сутки; занимать только СВОБОДНЫЕ слоты; не ближе 2 ч к любой другой публикации; если все слоты заняты второй чатом — рилсы не ставить, а сохранить в media-ветке на следующий день. 1–3 рилса в день, качество важнее количества.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-14) — ДЛИННЫЕ YOUTUBE: 8–12 МИНУТ, БЕЗ ИНТЕРАКТИВА, ОДИН РОЛИК В ДЕНЬ ПУБЛИКАЦИИ.** Никаких викторин, таймеров «угадай за 5 секунд», «миф или правда»-штампов, голосований, спрятанных предметов и прогресс-объекта — только сильная история (структура «3 ошибки / 3 шанса», холодное начало, крючки каждые 60–90 с, обещанный финал-таймлапс). В конце допускается один вопрос в комментарии. Пакет — к 19:00 по Алматы. Темы — из плана в state/next_youtube.md. Главная цель владельца — больше просмотров и удержание с первых секунд.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-14) — РИЛСЫ = ИСТОРИЯ С ГОЛОСОМ (заменяет «Instagram v2: человечки без слов»).** Все рилсы Instagram — исторические (по умолчанию древняя история: Египет, Греция, Рим, Лидия, Персия, Шёлковый путь, Центральная Азия), в мультстиле как исторические ролики из другого чата: человечки с круглой чёрной головой и большими глазами, цветная одежда, тёплые плоские фоны; крупные русские титры (белый + янтарный, чёрная обводка) — заголовок-вопрос вверху с 0 с и субтитр-ключевые слова внизу; РУССКАЯ ОЗВУЧКА Higgsfield (тот же голос, темп 1.07), 7 фраз ≈ 40–50 с; финал — вопрос с числом «Пиши в комментариях». Код: studio/films/hist-common (hist.js: man(), title(), sub(), chip(), temple(), coin(); mkdata.py), образцы h_eratos, h_coins, h_sparta; сборка studio/scripts/build.sh <film> <name> <key> synth. Факты — только проверенные веб-поиском.
> **КАЖДЫЙ ДЕНЬ НОВЫЕ ТЕМЫ, РИЛСЫ НЕ ПОХОЖИ ДРУГ НА ДРУГА (владелец 14.12).** В один день — три разные эпохи/места/темы (наука, деньги, война/дружба, быт, изобретения…), разные палитры, разные главные приёмы (загадка-число, «миф или правда», таймлапс, сравнение «до/после»), разные первые кадры. Не повторять темы из state/published.md и из задач «instagram: …» другого чата. Сюжет простой и понятный, ответ — только в конце, чтобы досматривали.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-13) — ДЛИННЫЕ ВИДЕО YOUTUBE ПУБЛИКУЕТ САМ ВЛАДЕЛЕЦ.** В дни длинного ролика (пн/ср/пт) НЕ загружать его через Windsor и НЕ спрашивать «Публикую YouTube в 19:00?». Вместо этого отправить Нурсултану (SendUserFile) готовый пакет: video.mp4, 3 обложки (thumb_A/B/C.jpg), ru.srt (+ другие .srt), и одним сообщением (SendUserMessage) — название, описание с главами и источниками, теги, рекомендуемое время 19:00 и чек-лист для Studio: категория «Образование», «не для детей», язык видео — русский, обложка A + «Тестирование и сравнение» A/B/C, субтитры .srt, конечная заставка на последнее видео, после публикации — «Связанное видео» в Shorts. Пакет к ~11:00. После того как владелец опубликует — найти видео через get_data (video_title) и записать в state/published.md.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-13) — SHORTS ПУБЛИКУЮТСЯ САМИ, БЕЗ ВОПРОСА.** К каждому длинному видео 2–3 Shorts; загружать через Windsor upload_video (public, category 27, не для детей) по одному в день в 13:30 Алматы (лимит Windsor 1/день, сброс в 13:00), через send_later. Перед выбором дня смотреть list_triggers: задачи «youtube: …» из другого чата держат свои дни (15, 17, 19, 20.12 …). В описании — ссылка на длинное видео; после выхода напоминать владельцу поставить «Связанное видео» в Studio.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-13) — УДЕРЖАНИЕ.** Главное — удержать зрителя; первые 3 секунды — самый важный момент каждого ролика (рилсы, Shorts, YouTube). Работай как сильный SMM-специалист. Чек-лист 0–3 с: в кадре 0 уже есть движение и конфликт/вопрос (не заставка, не пустой фон); крупный объект или герой в центре; одна короткая фраза-крючок крупно (≤ 7 слов, читается за 1 с); число-ловушка или открытая петля, ответ — только в конце; звук-удар на 0 с; первая смена кадра ≤ 1,5 с; без логотипов и «привет». На контакт-листе проверять отдельно кадры 0 / 0,5 / 1 / 2 / 3 с. По статистике сравнивать досмотры/охват, а не только просмотры.

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-07) — Instagram v2.** Раздел «Instagram v2: человечки без слов» ниже главнее всех других правил о рилсах (озвучка, головоломки, шаблоны r1/r2/r3/psy, «НИЧЕГО не публикуй без да» — для рилсов отменено).

## Instagram v2: человечки без слов (с 2026-12-07, решение владельца)
- ВСЕ 3 рилса в день — в стиле присланных примеров: светящиеся человечки-палочки на тёмном фоне, кинематографичные сцены (ночной город под дождём, комната в 5 утра, пробежка, спортзал, стадион, офис, горы), смена сцены каждые 3–6 с.
- БЕЗ ГОЛОСА. Higgsfield не нужен. Только музыка + звуки (studio/scripts/sbuild.sh → films/stick-common/stickmix.py, minor/major) и короткие подписи на экране НА АНГЛИЙСКОМ: теги над героями («DISCIPLINE», «SAVER»), счётчики («DAY 47», «6 145 349 ₸», «100 KG»), 1–2 короткие фразы-титра («IT'S RAINING.», «SAME SALARY.»).
- Темы: дисциплина, дружба, финансовая грамотность, спорт (+ привычки, характер, бизнес-мышление). Формат: два-три героя-архетипа с подписями (MOTIVATION vs DISCIPLINE, SPENDER vs SAVER, FAKE FRIEND vs REAL FRIEND…), путь через время («DAY 1 → DAY 365», «YEAR 1 → 10») и развязка.
- Финальный кадр-выбор: «WHICH ONE ARE YOU?» + герои с номерами 1/2(/3) + «COMMENT 1 OR 2 ↓» — это даёт комментарии. Подпись к посту — на русском (хук + 1–2 строки смысла + «Пиши цифру 👇» + 4–5 хэштегов).
- Код: библиотека films/stick-common/stick.js (позы stand/run/walk/sit/phone/sleep/slump/cheer/squat/push/climb/sitDesk/sad/give, figure(), tag(), caption(), chip(), сцены city/rain/road/lamp/room/gym/stadium). Образцы: films/disc (дисциплина), films/money (финансы). Каждый новый ролик — новый сюжет и хотя бы одна новая сцена/поза; не копировать чужие ролики один в один.
- Длина 25–35 с, 1080×1920. Контакт-лист sheet.sh на 12+ точках: подписи не перекрывают друг друга и героев, нижняя треть не пустая.
- ДЕНЬГИ — ТОЛЬКО В ДОЛЛАРАХ ($), не в тенге (решение владельца 07.12): на экране и в подписях к постам. Цифры (проценты, суммы) считать кодом и подписывать допущения («$200 / MONTH · 10% / YEAR»).
- ПУБЛИКАЦИЯ РИЛСОВ БЕЗ ВОПРОСА: владелец разрешил («Да, публикуй сам», 07.12). Готовые рилсы → ветка media-ГГГГММДД → send_later на 12:00/18:00/21:00, который сразу публикует через Windsor. Владельцу — файлы и короткий отчёт. Если публикация заблокирована — сразу PushNotification + SendUserMessage с просьбой написать «публикуй <название>». YouTube по-прежнему только после «да».

> **ПРИОРИТЕТ ВЛАДЕЛЬЦА (2026-12-05).** Раздел «YouTube (RU) v2» ниже главнее всех других правил о YouTube в этом файле и в промпте задачи. Если где-то написано «английский ролик для YouTube» — это устарело: YouTube теперь на РУССКОМ. Сценарий ближайшего ролика — state/next_youtube.md.

## YouTube (RU) v2 — с 2026-12-05
- Язык ролика, названия, описания, озвучки — РУССКИЙ. Канал PastSpark: история, оживлённая анимацией (Центральная Азия, Казахстан, Шёлковый путь, монголы, повороты мировой истории, древние люди). Аудитория ≈80% Казахстан.
- Higgsfield только для озвучки (тот же голос ElevenLabs, по фразе на сцену, темп 1.08–1.10). Никаких сгенерированных картинок: персонажи, карты, крепости, армии рисуются кодом.
- СИЛЬНАЯ ИСТОРИЯ: один герой или одно решение в центре; ясная цена ошибки; конфликт и нарастание. Холодное начало 0–30 с: покажи итог/последствие и открой интригу («досмотрите до конца — увидите момент, когда всё ещё можно было спасти»). Каждая глава заканчивается мини-крючком («и тогда случилось то, что…»). Повторный крючок каждые 60–90 с. Развязка + неожиданный факт в конце. Финал — вопрос с ответом в одно слово/цифру в комментариях + подписка на PastSpark. Легенды прямо называть легендами; спорные места — «источники расходятся».
- ЯРКАЯ АНИМАЦИЯ КОДОМ: смена картинки каждые 2–4 с; анимированные карты со стрелками и светящимися маршрутами; счётчики чисел; кинетические крупные слова-титры (2–4 слова); движение камеры (зум, панорама, параллакс 3 слоя); частицы (огонь, пыль, снег, искры); силуэты персонажей с простой мимикой/жестами; яркая контрастная палитра (тёмно-синий + оранжевый + жёлтый акцент); никаких статичных кадров дольше 4 с. Музыка — синтезированная (mix.py), громкость −14 LUFS, голос всегда разборчив. Проверяй контакт-лист (sheet.sh) на 20+ точках.
- НАЗВАНИЕ ≤ 60 символов: интрига + конкретика (число, год, место). Пример: «Один караван уничтожил империю. Отрар, 1218».
- ОБЛОЖКА 1280×720 (кодом): одна крупная фигура/лицо или объект, 2–3 слова крупно на плашке (не повторять название дословно), высокий контраст, читается на телефоне, без мелкого текста.
- СУБТИТРЫ: ru.srt + en, es, pt-BR, hi, de, fr, id (.srt с теми же таймингами); localizations.md — название и описание на этих 7 языках. Описание: 2–3 строки интриги, главы с таймкодами, источники, 3–5 хэштегов.
- Загрузка: upload_video с category_id "27", made_for_kids false. Язык видео по умолчанию в Studio — русский.

### Гур + интерактив (с 2026-12-06, решение владельца)
- Ведущий всех роликов YouTube — пещерный человек Гур. Только готовые картинки studio/films/gur/img/gur.png и gur_key.png; НОВЫЕ картинки Гура НЕ ГЕНЕРИРОВАТЬ. Оживлять кодом: резать на слои (голова, туловище, руки), моргание каждые 3–5 с, рот по громкости голоса, дыхание и наклон головы, жесты руками, предметы в руках, выходы из-за кадра, зум на лицо, нарисованные «!» «?», капли пота.
- Стиль ролика — бумажная аппликация как у Гура. КАЖДАЯ сцена показывает ПРОЦЕСС в движении (как строили, какими инструментами, по шагам 1-2-3), а не статичную картинку.
- ИНТЕРАКТИВ в каждом ролике: прогресс-объект в углу, который достраивается только в финале; 2–3 «Угадай за 5 секунд» (А/Б/В + таймер); 2–3 «Миф или правда?» со штампом; спрятанный символ (считать и написать число, ответ в закреплённом комментарии); пауза-челлендж; голосование одной буквой в комментариях.
- Интерактив: 4–5 остановок на ролик, не больше; каждая 6–8 с и заканчивается удивительным фактом. История главнее викторины.
- Мимика Гура кодом: брови и рот перерисовываются поверх картинки (удивление, хитрость, испуг, радость), минимум 8 смен за ролик.
- Награда за досмотр: в первые 10 с обещать визуальный финал (таймлапс, раскрытие тайны) и показать его в конце. Кадр 0–3 с — самый эффектный кадр ролика.
- Цвет: у каждой главы свой свет (рассвет, полдень, закат, ночь), частицы во всех сценах, переходы «разрыв бумаги» и «перелистывание папируса». Звук на каждое действие (синтез кодом).
- 3 обложки (thumb_A/B/C.jpg) для «Тестирования и сравнения» в Studio; 2–3 Shorts из ролика со ссылкой на полную версию; закреплённый комментарий с ответом на загадку.
- Перед рендером выполнять «Чек-лист качества» из state/next_youtube.md.
- Темы — ВСЕМИРНАЯ история, интересная всем (Египет, Рим, древняя инженерия, Титаник, чума, древние цивилизации), в виде конкретного вопроса («Как на самом деле…?»).

---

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
