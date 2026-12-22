# Kevin's Room: Handoff

**Project:** a new version of kevinpayan.com. A playable little 3D room where a cute robot shows off Kevin's CV.

> **Shipped into the site (Dec 21, branch `kevins-room`):** the room is now the site's homepage, **`/index.html` at the repo root is the source of truth** (this folder's `room.html` is the frozen prototype). three.js is bundled from npm (`three@0.170.0`) instead of the unpkg import map. The old React portfolio moved to **`/cv/`** (`cv/index.html`, unchanged `src/`); the in-room Boring CV links to it. Test URL params and `window.__*` debug globals only work in `npm run dev` (`import.meta.env.DEV`), never in the build. Share image: `public/og-room.jpg`. Vite: two inputs, `target: 'es2022'` (top-level await). Run locally: `npm run dev` → http://localhost:5173/?autostart&skipintro

> **Naming (Dec 21):** the robot is **unnamed** and the site is **"Kevin's Room"** (was "Beep's Room"). The neon sign reads **CDMX ♥** (also on the arcade side art). Panel asides are prefixed 🤖 instead of "Beep:". The code and this doc still say `beep` / "Beep" for the robot internally; that's fine, it's never shown to players.
**Status (2026-12-21):** prototype approved and **locked in**. Polish pass done. Waiting on final details from Kevin before porting it into the real site and publishing.
**Owner:** Kevin Payan

---

## 1. The idea in one paragraph

The site is a cozy bedroom at night: warm lamp, neon "CDMX ♥" sign, glowing arcade cabinet. You control Beep, a small toon robot, with WASD/arrows or by clicking/tapping. The hook is a quest: *"Kevin has a job interview today and forgot his stuff! Help me find 4 things that prove he's good."* The 4 items are Kevin's 4 CV sections, hidden in room objects. Secrets, knock-over physics and jokes make exploring fun. A **"Boring CV"** button is always visible for recruiters who just want the facts.

**Tone:** funny, cute, unserious, while the content stays 100% real CV.

---

## 2. Files

```
prototype/kevins-room/
├── HANDOFF.md                  ← this file
├── room.html                   ← ★ THE CURRENT PROTOTYPE (single file, Three.js)
└── concepts/                   ← how we got here (reference only)
    ├── robot-hero-v1.html      first test: 3D robot next to the name, buttons
    ├── robot-hero-v2.html      + toon outlines, pointing, sleep, dizzy, sounds
    ├── six-directions.html     6 site directions explored (picked #1 + #3)
    ├── hybrid-concept.html     "Beep's Room, after dark" concept sheet (2D clickable sketch)
    └── room-v1.html            first playable room (before the polish pass)
```

The live site (`src/`, `index.html`) is **untouched**. It's still the editorial React version.
`prototype/` sits outside the Vite build, so it doesn't affect deploys.

### Run it locally
```bash
cd prototype/kevins-room
python3 -m http.server 8765
# open http://localhost:8765/room.html
```
It needs a local server (ES modules + import map). Opening the file directly won't work. Three.js and fonts load from CDNs, so you need internet.

### Test URL params (dev only, remove before publishing)
| Param | Effect |
|---|---|
| `?autostart` | skip the start screen |
| `&skipintro` | skip the camera swoop |
| `&pos=x,z` | place Beep at a floor position (room spans about -4.7 to 4.7) |
| `&use=books` | trigger an interaction (comma list runs in sequence, e.g. `dog,switch`) (`books`, `arcade`, `dog`, `phone`, `crt`, `switch`) |
| `&ball=x,z` | place the ball |
| `&kick=vx,vz` | give the ball a velocity (600ms after load) |
| `&walk=r` | hold movement keys (`u`,`d`,`l`,`r`) |

---

## 3. How we got here (decisions)

1. The current site is an editorial "here's what I do" CV page (paper/oxblood, Fraunces). Kevin found it too CV-like and wanted something **funny/interesting/unserious**.
2. Prototyped a 3D robot next to the name. Kevin liked it, but the **buttons weren't obvious**. Fixed with pointing, sticker buttons and a nudge animation.
3. Explored 6 directions (`six-directions.html`). Kevin liked **#1 Cozy Workshop** and **#3 Insert Coin (neon arcade)**.
4. Merged them: **"Beep's Room, after dark"** (cozy room + neon + light game layer).
5. Kevin felt "something is missing". Diagnosis: you were clicking a picture. Fix: **you control Beep + a quest + stuff to knock over**.
6. Playable prototype built. Kevin: *"I love this"*. Direction **locked**: no new content, polish only.
7. Polish pass: detail on every object, sound, camera moves, particles, highlight outlines.

**Rules that came out of this:**
- Prototype outside the real site first. Don't edit `src/` without asking.
- Always keep an escape hatch for recruiters (Boring CV mode).
- Never force anyone to "play" to read the CV. No fail states, no timers.
- Content = the real CV. Jokes go around the content, never replace it.

---

## 4. The experience (spec)

### Start screen
Pixel title "KEVIN'S ROOM", subtitle *"a tiny game about Kevin Payan, software engineer"*, controls, "PRESS ANY KEY / TAP TO START", and a **"no time? skip to the boring CV →"** link. The camera drifts slowly behind the blurred overlay.

### Controls
- **Desktop:** WASD / arrows to move, **E / Space / Enter** to use, or click anywhere (Beep floats there; clicking an object walks over and uses it). Esc closes panels.
- **Touch:** tap to move, tap objects to use them.
- A green prompt (`[E] READ THE BOOKS`) appears over whatever's in reach, and that object gets a **green outline**.

### The quest: "Interview Kit" (checklist top-left, green ◆ markers over items)
| ★ Object | CV section | Panel content | Joke |
|---|---|---|---|
| 📚 Bookshelf | **Skills** | Languages, Frontend, Backend, Infra & Data, Other + AWS cert trophy | "It's Not a Bug, It's a Feature". Beep polishes the trophy daily. |
| 🕹️ Arcade cabinet | **Work** | "CAREER QUEST · LEVEL SELECT": LVL 3 Capital One SWE II, LVL 2 Capital One SWE, LVL 1 Trimble intern | the level-select framing itself (the "boss defeated" box was removed, Dec 21) |
| 🐶 Dog (asleep in bed) | **HuellitasApp** | Pet-owner ↔ dog-walker platform, stack, "coming soon" | Dog wakes and **follows you**: "you're walking a dog. That's the demo." During party mode the awake dog **dances**: off-beat hops, fast tail wag, head tilt, wiggle, a twirl every 4s, floating neon music notes (♪ ♫). |
| ☎️ Phone (rings until answered) | **Contact** | Email, GitHub, LinkedIn, Mexico City | "Leave a message after the beep. …That's me. I'm the beep." |

**Finish all 4:** Beep spins, confetti and a fanfare play, then a final card: *"Kevin is ready for his interview! The only thing missing is… the interview."* with an **✉ EMAIL KEVIN** button and a secrets count.

### Secrets (4, counter top-right, achievement toast + jingle)
| Secret | How |
|---|---|
| PARTY MODE | flip the light switch: party (room dims, neon cycles colors, disco ball drops in on a long cord from off-screen with a small spring bounce + pendulum swing (whoosh SFX) and is pulled back up after, Beep dances, camera leans toward the desk) with **a YouTube song playing on the CRT** for `PARTY_SONG.len` s. Falls back to an 8s synth beat if YouTube isn't ready / is blocked. Flipping again mid-party: "You can't stop the party." |
| PLANT DOWN | bump the plant ("Kevin talks to that plant") |
| GOOOAL | score in the mini goal (left wall, under the window). Detection: ball centre behind the goal line between the posts (no velocity/cooldown conditions); ball physics sub-steps ≤10cm so fast shots/low fps can't tunnel through the side nets. Only a goal counts: hard wall hits just thud (and sometimes get a "Wide!" line). Each goal: cheer SFX, confetti from the net, a new line (4 escalating, then a counter), ball resets to its spot. |
| RECRUITER MODE | use the CRT computer or the Boring CV button |

**Other interactions:** the CDMX neon sign and the window (Mexico City skyline) are decoration only. The "start before you're ready" poster is decoration only (not interactive). Poking Beep gives random lines, and 6 pokes makes him dizzy.

- **Petting the dog (Dec 21):** once the dog is awake, the "pet the dog" prompt is **not** always offered (he follows 1m behind, so it was always up). Instead, every 20-30s while you stand still away from other objects, he trots round to a visible spot, sits, looks up with a ♥? bubble and a little whine (`dogState.askIn/asking`, `ASK_LEN` 6s); the prompt shows only then. Moving cancels the ask. **Clicking the dog always pets**, ask or not. Using it plays a 2.2s pet: the robot turns side-on to the camera (so you see the arm and the dog, not its back), leans in, and its right arm **telescopes** out to pat his head; the dog trots in front, sits, shuts his eyes, wags hard, and pink hearts float up (`petHeart`). Bark midway, soft pat sounds, rotating lines (`PET_LINES`). Walking cancels it. No prompt/highlight while it plays. Code: `S.pet`, `S.petDir`, `// ---- pet ----` blocks in tick.

### Boring CV mode
A full-screen plain page in the old site's palette (paper/oxblood/Fraunces) with the whole CV and links. Reachable from the start screen, the top-right button, and the CRT.

### Night only
Plum room, neon glow, lamp light cone, dust in the air, twinkling stars. **Day mode was removed (Dec 21)**; the light switch now triggers party mode.

---

## 5. Look & sound

- **Style:** toon shading (3-step) + black ink outlines ("inverted hull"), bloom on neon, soft vignette + light film grain.
- **Brightness cap (`LIT_CAP`):** toon/lambert shaders softly cap lit surfaces below the bloom threshold, so **only neon (MeshBasic) materials glow**. Without it, Beep and the dog turned into white blobs near the arcade/lamp (point lights are inverse-square). To make something glow, use `neon()`, not a brighter light.
- **Night palette:** plum `#2C2040`/`#4A3560`, lamp `#FFB86B`, neon pink `#FF3D7F`, cyan `#3DF2FF`, lime `#B6FF3D`.
- **Beep:** paper head, dark face screen with lime eyes, oxblood body with a white heart, pink antenna bulb, cyan hover ring.
- **Fonts:** Fraunces (titles, Beep's voice), Press Start 2P (HUD/arcade), VT323 (CRT), Inter (body).
- **Sound:** all synthesized in the browser (no audio files). Talk blips, coin, ring, bark, thud, kick, quest/secret jingles, fanfare. Mute button top-right, on by default after the first key or tap.
- **Camera:** isometric-ish perspective, swoops in on start, follows Beep gently, zooms toward opened objects, small shake on impacts.

---

## 6. How the code is organized (`room.html`)

One file, vanilla Three.js r170 (CDN import map). Sections in order:

| Section | What's there |
|---|---|
| AUDIO | `tone()`, `noise()`, `SFX.*` (WebAudio synth) |
| RENDERER + POST | EffectComposer → RenderPass → UnrealBloom → vignette/grain ShaderPass → OutputPass |
| MATERIALS + HELPERS | `toon()`, `outlineMat()` (normal + highlight), `neon()` (colors >1.0 so bloom catches them), `add()` mesh helper (auto outline), `tex()` canvas textures |
| TEXTURES | floor planks, wallpaper, wainscot, rug, keyboard, arcade side art (all procedural canvas) |
| WORLD DATA | `colliders` (floor AABBs), `interactables` (id, label, pos, radius, hit object, prompt anchor, quest), `knockables` |
| Objects | window, bookshelf, desk/CRT/phone, trash, switch (+ disco ball/party light), sign/poster, arcade, lamp, dock, plant, wall guitar (decoration, back wall above the trash), ball + mini goal, dog bed + dog, Beep, quest markers |
| PARTICLES | `spawn()`, `puff()` (hover rings), `burst()` (debris + dust), `confetti()` |
| UI | `toast()`, `say()` (typewriter bubble), `secret()`, `completeQuest()`, `openPanel()/closePanel()` |
| CONTENT | the 4 panels (HTML strings) + `finale()` |
| `use(it)` | what every object does |
| INPUT | keys, click/tap-to-move (raycast floor), hover highlight |
| LOOP `tick()` | movement + collision, Beep animation, nearest interactable, knockables, ball physics, dog AI, ambient animation, party mode, phone ring, particles, camera |

**Party TV (YouTube on the CRT):** set `PARTY_SONG = { id, start, len }` in `room.html` (currently "nsqk, Nina - tuffluv (Visualizer)", `EEdpkWgVDZY`). How it works:
- A real YouTube iframe (via the IFrame API, `youtube-nocookie.com`) sits in `#tv3d` **behind** the WebGL canvas, placed on the CRT screen with `CSS3DRenderer` (`placeTV()`).
- During the party the CRT screen mesh is swapped for `crtHole` (`NoBlending`, opacity 0), which punches a transparent hole in the canvas. Things in front of the desk still cover the video correctly.
- Needs: `alpha: true` on the renderer, **no background on `<body>`** (it would paint over the z-index -1 layer; the colour lives on `<html>`), and the bloom blend patched to leave alpha alone (UnrealBloom's blur writes alpha 1).
- **Gotcha (fixed):** the first `CSS3DRenderer.render()` moves `#tv` into the renderer's own div, and moving an iframe **reloads** it. That used to reset the player on the first party, so the song only played from the second flip on. `placeTV()` now renders once at init, before the player iframe exists. Never re-parent `#tv` after the player is created.
- The YouTube API loads ~1.2s after page load (during the start screen). After the player presses start, a warm-up plays the song at **volume 0** (not `mute()`: muting then unmuting made Chrome block the real play) and pauses at `start`, so the switch starts it instantly. A guard pauses any playback outside a party.
- Flip while the player is still loading: the party starts and the song joins when it's ready (`TV.pending`). Synth beat if it's not ready within 3s, or not playing 4.5s after the switch (blocked, ad blocker, embedding disabled).
- **Testing caveat:** YouTube's anti-bot check limits automated browsers (Playwright) to roughly the first minute of a video: start offsets past ~60s never play there, but they work in a real browser. To test the flow in automation, temporarily set `start` to 0–30.
- Mute button also mutes the video.

**To change CV content:** edit `CONTENT` (panels) and the `#cv` HTML block. Both must match `src/components/*.jsx` / the real CV.

---

## 7. Known issues / not yet verified

- Headless testing: launch Chromium with `--use-angle=metal` (GPU, ~70 fps). SwiftShader runs ~5 fps and game time crawls (dt is clamped), so things look "stuck". Port 8765 may be held by an old server serving a stale scratchpad copy; check `lsof -iTCP:8765`.
- ⚠️ **Only tested in a headless browser** (screenshots). Not yet tested by hand: real keyboard feel, **phone/tablet**, sound levels, Safari.
- Three.js + fonts load from **unpkg / Google Fonts CDNs**. For production, install `three` via npm and bundle it.
- Test URL params are still in the file (plus `window.__TV`, `__DB`, `__goal`, `__ball`, `__S`, `__dog` debug globals when `?autostart` or `?dbg`). Remove before publishing.
- **Mobile (checked Dec 21 in iPhone 13 emulation, portrait + landscape):** tap-to-move, tapping all 4 quest objects, panels, Boring CV, party mode all work, no errors. Fixes made: the camera now pulls back on narrow screens to fit the whole room (`camDist` keeps ~15 world units across; desktop unchanged at 20.5) and nudges the room below the quest card in portrait (`setViewOffset`); compact HUD on landscape phones (`@media (max-height: 500px)`). Still needs a **real phone**: actual frame rate on mid-range Android/older iPhones, iOS Safari audio/YouTube, safe-area notch spacing. In portrait the room is small and the speech bubble covers a chunk of it.
- **Phones, sharpness:** render resolution starts at 2× and steps down (1.5× → 1.25×) if the first seconds after start run under 45fps (`adaptRes`, real-time based). Desktop goes through the same check.
- **Phones, party mode:** no silent warm-up on touch (iOS ignores `setVolume`); tapping the switch flips it immediately inside the tap (browsers only allow sound from a direct tap); watchdog (3s on touch) also falls back to the synth beat if the browser force-muted the video (iOS). Needs confirming on a real iPhone.
- Party TV: not yet tested on iOS Safari (unmuted playback started from a tap may be blocked → falls back to synth). Some music videos block embedding (also → synth). The CRT is small on screen (~70px wide on a 1280px window even with the camera lean).
- No loading screen yet. On slow connections the start screen appears before fonts and textures are ready.
- Performance on low-end phones unknown (bloom + shadows + ~300 meshes). Might need a "low quality" mode (no bloom, no shadows, DPR 1).
- Accessibility: the game itself isn't screen-reader friendly. **Boring CV mode is the accessible path**, so it should be very easy to find, maybe also with a `<noscript>` fallback.
- SEO: the CV text is inside JS strings and canvas. Search engines should get real HTML (the boring CV block in the page helps; keep it in the DOM).
- `prefers-reduced-motion` only partly respected (shake is off; floating and spinning still on).
- Minor: a small cyan glow sometimes shows at the very top edge of the frame (unidentified; check on a real screen).

---

## 8. Next steps before publishing

**A. Port into the real site** (`src/` → replaces the current editorial site)
- Recommended: keep the scene as **vanilla Three.js modules** inside the existing Vite project (`npm i three`), mounted from a single React component. This is the fastest path and keeps all working code as is. A rewrite to React Three Fiber is possible but not needed.
- Split `room.html` into modules (audio, materials, world/objects, beep, dog, ui, content, loop).
- Move CV content into one data file shared by the panels **and** the Boring CV page.
- Keep the Boring CV page as a real route/HTML (good for SEO, accessibility, and people who share the link).
- Update `index.html` meta / OG image (new screenshot of the room), title, description.

**B. Test**
- Real devices: iPhone Safari, Android Chrome, a low-end laptop. Check frame rate, tap-to-move, text sizes, sound.

**C. Deploy**
- Hosting is **AWS Amplify** (kevinpayan.com, auto-deploys from the GitHub repo `Kevin-Payan/myportfolio`). Push to a branch first and use an Amplify preview if available.

**D. Optional (proposed, not approved yet)**
- **Playable arcade mini-game "Career Quest":** 30–60s pixel side-scroller, 3 levels (Trimble → Capital One → Capital One II), collect skills, boss = Legacy Oracle Database, no losing, skip button, then ends on the current level-select card. Moderate effort, self-contained.

---

## 9. Final details to confirm (Kevin)

Fill these in before we publish:

- [ ] **Replace** the current site completely, or keep the editorial version at a URL like `/cv`?
- [ ] **PDF CV download**: add a real PDF? (Boring CV mode currently is a page, not a PDF.)
- [ ] **Jokes OK?** ("Kevin talks to that plant", "It's Not a Bug, It's a Feature")
- [ ] **Sound** on by default, or off until you press the speaker?
- [x] ~~Night or day~~: night only, day mode removed (Dec 21).
- [ ] Arcade mini-game: **build now**, later, or never?
- [ ] Anything personal to add to the room later? (Locked for now. Only if you want.)
- [ ] New **OG/share image** of the room: OK to generate from a screenshot?
- [ ] Analytics (e.g., how many people finish the quest)? Yes / no
- [ ] Final CV content check: roles, dates, skills, HuellitasApp status ("coming soon")

---

*Prototype by Claude Code with Kevin, Dec 2026.*
