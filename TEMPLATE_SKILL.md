# Glassmorphic Video Templates — LLM Skill File

You are generating a `video_data.json` file for a Remotion-based glassmorphic video system.
This file drives a fully automated video renderer. Your only job is to output valid JSON.

---

## How the system works

- Each video is a sequence of **scenes**
- Each scene picks one **template** and passes **props** to it
- Optionally, a scene can have an **audio** track
- The renderer plays scenes back-to-back in order

---

## JSON structure

```json
{
  "scenes": [
    {
      "template": "TemplateName",
      "props": { ...template-specific props... },
      "audio": "sound_effects/filename.mp3",   // optional
      "duration": 6                             // seconds (integer)
    }
  ]
}
```

### Rules

- `template` — must exactly match one of the template names listed below
- `props` — object with the fields defined per template (required fields must be present)
- `audio` — optional. Path relative to `public/`. Available files:
  - `sound_effects/Tech_logo.mp3`
  - `sound_effects/bass_logo_reveal.mp3`
  - `sound_effects/dark.mp3`
  - `sound_effects/data_reveal_sound.mp3`
  - `sound_effects/diamond_tunes.mp3`
  - `sound_effects/installation.mp3`
  - `sound_effects/sound_soul.mp3`
  - `sound_effects/stuttering_effect.mp3`
- `duration` — scene length in seconds. Minimum 4. Recommended range per template shown below.
- Local video files go in `"video": "videos/filename.mp4"` and local images go in `"logo": "logos/filename.png"`
- Remote image URLs (Unsplash etc.) can be used directly in `background`

---

## Available Templates

---

### 1. `GlassHero`

**Use for:** Opening title card, chapter intro, section header. Always use as the **first scene** of a video.

**Duration:** 6–10 seconds

| Prop                 | Type   | Required | Default                                                | Notes                                                                  |
| -------------------- | ------ | -------- | ------------------------------------------------------ | ---------------------------------------------------------------------- |
| `title`              | string | ✅       | —                                                      | Main headline. Keep under 5 words for best fit.                        |
| `subtitle`           | string | ❌       | —                                                      | Supporting tagline below the title                                     |
| `tagline`            | string | ❌       | —                                                      | Small eyebrow text above the title, shown in accent color in UPPERCASE |
| `background`         | string | ❌       | dark gradient                                          | Full URL to a background image (Unsplash works)                        |
| `backgroundGradient` | string | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient used when no `background` image is given                  |
| `accentColor`        | string | ❌       | `"#a78bfa"`                                            | Hex color for tagline text and animated accent line                    |
| `overlayOpacity`     | number | ❌       | `0.45`                                                 | 0–1 darkness overlay on top of background image                        |
| `textAlign`          | string | ❌       | `"center"`                                             | `"left"`, `"center"`, or `"right"`                                     |

**Example:**

```json
{
  "template": "GlassHero",
  "props": {
    "title": "The Future of AI",
    "subtitle": "How language models are reshaping everything",
    "tagline": "2025 Report",
    "background": "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    "accentColor": "#a78bfa"
  },
  "audio": "sound_effects/Tech_logo.mp3",
  "duration": 8
}
```

---

### 2. `GlassDonut`

**Use for:** Showing a single percentage metric — accuracy, completion rate, efficiency, score.

**Duration:** 5–8 seconds

| Prop          | Type   | Required | Default     | Notes                                        |
| ------------- | ------ | -------- | ----------- | -------------------------------------------- |
| `title`       | string | ✅       | —           | Chart heading                                |
| `value`       | number | ✅       | —           | 0–100 (percentage)                           |
| `label`       | string | ❌       | —           | Small label inside the ring below the number |
| `background`  | string | ❌       | dark        | Background image URL                         |
| `accentColor` | string | ❌       | `"#3b82f6"` | Ring and glow color                          |

**Example:**

```json
{
  "template": "GlassDonut",
  "props": {
    "title": "Model Accuracy",
    "value": 94,
    "label": "On Benchmark",
    "accentColor": "#22c55e",
    "background": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe"
  },
  "duration": 6
}
```

---

### 3. `Glass2Donut`

**Use for:** Side-by-side comparison of two percentages — before/after, A vs B, manual vs automated.

**Duration:** 6–8 seconds

| Prop          | Type   | Required | Default     | Notes                                |
| ------------- | ------ | -------- | ----------- | ------------------------------------ |
| `title`       | string | ✅       | —           | Heading above both rings             |
| `leftValue`   | number | ✅       | —           | 0–100, left ring                     |
| `leftLabel`   | string | ✅       | —           | Label under left ring                |
| `rightValue`  | number | ✅       | —           | 0–100, right ring                    |
| `rightLabel`  | string | ✅       | —           | Label under right ring               |
| `background`  | string | ❌       | dark        | Background image URL                 |
| `accentColor` | string | ❌       | `"#3b82f6"` | Both rings use the same accent color |

**Example:**

```json
{
  "template": "Glass2Donut",
  "props": {
    "title": "Efficiency Boost",
    "leftValue": 40,
    "leftLabel": "Manual Process",
    "rightValue": 95,
    "rightLabel": "AI Automated",
    "accentColor": "#a78bfa",
    "background": "https://images.unsplash.com/photo-1497366216548-37526070297c"
  },
  "duration": 7
}
```

---

### 4. `Glass3Donut`

**Use for:** Showing three related metrics at once — system performance, multi-category comparison, team scores.

**Duration:** 7–10 seconds

| Prop          | Type     | Required | Default     | Notes                                    |
| ------------- | -------- | -------- | ----------- | ---------------------------------------- |
| `title`       | string   | ✅       | —           | Heading above all three rings            |
| `values`      | number[] | ✅       | —           | Array of exactly 3 numbers, each 0–100   |
| `labels`      | string[] | ✅       | —           | Array of exactly 3 strings, one per ring |
| `background`  | string   | ❌       | dark        | Background image URL                     |
| `accentColor` | string   | ❌       | `"#3b82f6"` | All three rings share the same color     |

**Example:**

```json
{
  "template": "Glass3Donut",
  "props": {
    "title": "System Performance",
    "values": [91, 76, 84],
    "labels": ["Throughput", "Latency Score", "Uptime"],
    "accentColor": "#00f2fe",
    "background": "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  "duration": 8
}
```

---

### 5. `GlassCodeBlock`

**Use for:** Displaying a code snippet with a typing animation. Great for tutorials, CLI commands, API usage demos.

**Duration:** 5–10 seconds (longer for more code)

| Prop          | Type   | Required | Default        | Notes                                                                 |
| ------------- | ------ | -------- | -------------- | --------------------------------------------------------------------- |
| `title`       | string | ✅       | —              | Heading above the code window                                         |
| `code`        | string | ✅       | —              | The code to type out. Use `\n` for line breaks.                       |
| `language`    | string | ❌       | `"typescript"` | Shown as a badge (cosmetic only, e.g. `"bash"`, `"python"`, `"json"`) |
| `background`  | string | ❌       | dark           | Background image URL                                                  |
| `accentColor` | string | ❌       | `"#22c55e"`    | Language badge color                                                  |

**Example:**

```json
{
  "template": "GlassCodeBlock",
  "props": {
    "title": "Install & Run Locally",
    "language": "bash",
    "code": "curl -fsSL https://ollama.com/install.sh | sh\nollama run llama3",
    "accentColor": "#22c55e",
    "background": "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  "duration": 6
}
```

---

### 6. `GlassBarChart`

**Use for:** Comparing multiple values — model benchmarks, ranking, revenue by category, test scores across models.

**Duration:** 6–10 seconds (more bars = more time)

| Prop          | Type     | Required | Default        | Notes                                                                 |
| ------------- | -------- | -------- | -------------- | --------------------------------------------------------------------- |
| `title`       | string   | ✅       | —              | Chart heading                                                         |
| `values`      | number[] | ✅       | —              | Array of numbers (any scale, not just 0–100). Max 8 bars recommended. |
| `labels`      | string[] | ✅       | —              | Array of strings, one per bar. Must match length of `values`.         |
| `background`  | string   | ❌       | light gradient | Background image URL. Light/bright backgrounds work best here.        |
| `accentColor` | string   | ❌       | `"#2563eb"`    | All bars use this color                                               |

**Example:**

```json
{
  "template": "GlassBarChart",
  "props": {
    "title": "Model Benchmark Scores",
    "values": [91, 88, 82, 79, 74, 95],
    "labels": ["Claude", "GPT-4", "Gemini", "Mistral", "Llama", "DeepSeek"],
    "accentColor": "#6366f1",
    "background": "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
  },
  "duration": 8
}
```

---

### 7. `GlassVideoSection`

**Use for:** B-roll scene with an overlaid headline and subtitle. The video plays as a full-screen background. Use for transitions, cinematic moments, or statement scenes.

**Duration:** 5–10 seconds

| Prop          | Type   | Required | Default     | Notes                                                                             |
| ------------- | ------ | -------- | ----------- | --------------------------------------------------------------------------------- |
| `video`       | string | ✅       | —           | Path relative to `public/`. Must be a local file. e.g. `"videos/drone_hills.mp4"` |
| `title`       | string | ❌       | —           | Large text overlay on the video                                                   |
| `subtitle`    | string | ❌       | —           | Smaller supporting text below title                                               |
| `accentColor` | string | ❌       | `"#3b82f6"` | Reserved for future use                                                           |

**Available local videos:**

- `videos/drone_hills.mp4`

**Example:**

```json
{
  "template": "GlassVideoSection",
  "props": {
    "video": "videos/drone_hills.mp4",
    "title": "The World Is Changing",
    "subtitle": "AI is at the centre of it all."
  },
  "duration": 7
}
```

---

### 8. `GlassSplitFeature`

**Use for:** Side-by-side layout with a text panel on the left and an image on the right. Great for feature explanations, product showcases, or pairing a stat/quote with a visual.

**Duration:** 6–12 seconds

| Prop         | Type   | Required | Default | Notes                                     |
| ------------ | ------ | -------- | ------- | ----------------------------------------- |
| `title`      | string | ✅       | —       | Heading in the left glass card            |
| `text`       | string | ✅       | —       | Body copy below the title                 |
| `image`      | string | ✅       | —       | Full URL to an image shown on the right   |
| `background` | string | ❌       | dark    | Background image URL (behind both panels) |

**Example:**

```json
{
  "template": "GlassSplitFeature",
  "props": {
    "title": "Long-Horizon Coding",
    "text": "Handles complex multi-step programming tasks across thousands of lines with full context retention.",
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "background": "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
  },
  "duration": 10
}
```

---

### 9. `GlassImageFocus`

**Use for:** Highlighting a single image with an optional title overlay. Use when you want a clean, full-focus visual moment — a screenshot, diagram, product image, or chart.

**Duration:** 5–10 seconds

| Prop    | Type   | Required | Default | Notes                                                          |
| ------- | ------ | -------- | ------- | -------------------------------------------------------------- |
| `image` | string | ✅       | —       | Full URL to the image to display (shown at 70% width, centred) |
| `title` | string | ❌       | —       | Short label displayed above the image                          |

**Example:**

```json
{
  "template": "GlassImageFocus",
  "props": {
    "title": "Real-World Impact",
    "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995"
  },
  "duration": 8
}
```

---

### 10. `GlassOutro`

**Use for:** Closing card. Always use as the **last scene**. Shows logo, call to action, and a glowing accent line.

**Duration:** 5–8 seconds

| Prop              | Type   | Required | Default                        | Notes                                                                                         |
| ----------------- | ------ | -------- | ------------------------------ | --------------------------------------------------------------------------------------------- |
| `title`           | string | ✅       | —                              | Main closing message. e.g. `"Thanks for watching"`                                            |
| `subtitle`        | string | ❌       | `"Subscribe for more content"` | Call to action or channel name                                                                |
| `logo`            | string | ❌       | `"logos/logo.png"`             | Path relative to `public/`. Local PNG/SVG.                                                    |
| `backgroundVideo` | string | ❌       | —                              | Local video as background. e.g. `"videos/drone_hills.mp4"`. Takes priority over `background`. |
| `background`      | string | ❌       | dark gradient                  | Background image URL. Used when no `backgroundVideo` is set.                                  |
| `accentColor`     | string | ❌       | `"#00e0ff"`                    | Glow color on logo and accent line                                                            |

**Available local logos:**

- `logos/logo.png`

**Example:**

```json
{
  "template": "GlassOutro",
  "props": {
    "title": "Thank you for watching",
    "subtitle": "Subscribe for more AI content",
    "logo": "logos/logo.png",
    "backgroundVideo": "videos/drone_hills.mp4",
    "accentColor": "#00e0ff"
  },
  "duration": 6
}
```

---

## Suggested video structures

### Short explainer (30–45 sec)

1. `GlassHero` — title + hook (8s)
2. `GlassDonut` or `Glass2Donut` — key stat (6s)
3. `GlassCodeBlock` — demo (6s)
4. `GlassBarChart` — comparison (8s)
5. `GlassOutro` — close (6s)

### Data-heavy video (45–60 sec)

1. `GlassHero` — title (8s)
2. `GlassVideoSection` — cinematic B-roll (7s)
3. `Glass3Donut` — three metrics (8s)
4. `GlassBarChart` — ranking (8s)
5. `Glass2Donut` — before/after (7s)
6. `GlassCodeBlock` — how to (6s)
7. `GlassOutro` — close (6s)

### Cinematic brand video (20–30 sec)

1. `GlassHero` — title card (8s)
2. `GlassVideoSection` — B-roll with quote (8s)
3. `GlassOutro` — logo + CTA (7s)

---

## Full Production Workflow

This is the end-to-end repeatable pipeline for every video. Follow the steps in order.

---

### Step 1 — Plan the video & write `SCRIPT.md`

Before touching any JSON, write a human-readable script file called `SCRIPT.md` in the project root. This is your source of truth for both scene structure and narration.

**Format:**

```markdown
# [Video Title] — Video Narration Script

## Scene 1 — TemplateName (0:00–0:08)

**On-screen:** [What the template shows]
**Say:**
"Narration line for this scene."

## Scene 2 — TemplateName (0:08–0:15)

...
```

**Rules:**

- One section per scene, numbered sequentially
- Include the template name and rough timestamp range
- `**On-screen:**` describes the visual (title, stats, chart values, etc.)
- `**Say:**` is the exact narration that will be fed to TTS
- Keep each narration to the expected scene duration (8s ≈ ~20 words, 12s ≈ ~35 words)
- End with a `## Total Estimated Read Time` line

---

### Step 2 — Generate `video_data.json` from `SCRIPT.md`

With `SCRIPT.md` written, ask the LLM (using this skill file) to generate `src/video_data.json`.

Prompt the LLM with:

> "Using the TEMPLATE_SKILL.md spec, generate a `video_data.json` for the following script: [paste SCRIPT.md content]"

The LLM will:

- Pick the correct template for each scene
- Fill in all required props from the on-screen descriptions
- Set placeholder durations (matching the script timestamps)
- Leave `"audio": "audio/sX.wav"` fields in place for later

Save the output to `src/video_data.json`.

---

### Step 3 — Write `Qwen3-TTS-test/scripts.json` from `SCRIPT.md`

Extract every `**Say:**` line into `Qwen3-TTS-test/scripts.json`:

```json
{
  "scripts": [
    {
      "id": "s1",
      "text": "Meet Kimi K2.6. The new open-source powerhouse built for coding and agentic AI."
    },
    { "id": "s2", "text": "It delivers state-of-the-art coding performance..." }
  ]
}
```

- `id` must match scene order: `s1`, `s2`, ... `sN`
- Text must be exactly the narration from `SCRIPT.md` — no paraphrasing
- One entry per scene, same count as scenes in `video_data.json`

---

### Step 4 — Generate cloned voice audio

Run the bat file from the project root:

```bat
Qwen3-TTS-test\run.bat
```

- Reads `Qwen3-TTS-test/scripts.json` automatically
- Skips any `sX.wav` that already exists in `out/` (safe to re-run)
- Outputs land in `Qwen3-TTS-test/out/s1.wav`, `s2.wav`, etc.
- Uses the local reference voice in `Qwen3-TTS-test/reference/`
- GPU (RTX 4060) is auto-detected; falls back to CPU if unavailable

---

### Step 5 — Measure audio durations & update `video_data.json`

Run this to get exact durations:

```bash
cd Qwen3-TTS-test
.\.venv\Scripts\python.exe -c "import soundfile as sf; from pathlib import Path; [print(f'{p.name}: {sf.info(p).duration:.2f}s') for p in sorted(Path('out').glob('s*.wav'))]"
```

Then round **up** each duration to the nearest integer and update `src/video_data.json`:

- Set each scene's `"duration"` to match its measured audio length
- Set each scene's `"audio"` to `"audio/sX.wav"` (relative to `public/`)

Example:

```json
{
  "template": "GlassHero",
  "props": { ... },
  "audio": "audio/s1.wav",
  "duration": 14
}
```

---
### Step 6 — Copy audio assets into the project

```bash
mkdir -p public/audio
copy Qwen3-TTS-test\out\s*.wav public\audio\
```

---

### Step 7 — Render the final video

```bash
npx remotion render src/index.ts GlassVideo out/GlassVideo.mp4
```

- Renders all scenes back-to-back at 60fps with embedded narration
- Output is saved to `out/GlassVideo.mp4`

---

### Step 8 — Generate `out/GlassVideo.md` (YouTube description + thumbnail prompt)

Create `out/GlassVideo.md` — same name as the video, same folder. It must contain all of the following sections in order:

#### 1. YouTube Title

Three punchy title options. Lead with the biggest stat or claim. Under 70 characters each.

#### 2. YouTube Description

Structure:

- 2–3 sentence hook about what the video covers
- `**What's covered:**` bullet list drawn from the scene list in `SCRIPT.md`
- Product/subject links (official site, API, GitHub, docs)
- My links (always include exactly as below — do not change URLs):

```
🔗 My Links
☕ Support me — https://ko-fi.com/promptengineer
📱 Patreon — https://www.patreon.com/PromptEngineer975
📞 Book a Call — https://calendly.com/prompt-engineer48/call
💀 GitHub — https://github.com/PromptEngineer48
🔖 Twitter/X — https://twitter.com/prompt48
```

#### 3. Timestamps

One line per scene: `0:00 — Scene description`. Derive from actual scene durations in `video_data.json` (duration in seconds, cumulative).

#### 4. Tags

Hashtag format, all on one line, no spaces between tags:

```
#Tag1,#Tag2,#Tag3 ...
```

Include: topic-specific tags, model/tool name tags, generic AI/dev tags, and `#PromptEngineer`.

#### 5. Thumbnail Generation Prompt

Two versions — one data/UI focused, one face-forward — formatted as fenced code blocks, ready to paste into Midjourney, Ideogram, or Flux. Always specify `16:9`, dark glassmorphic background, and the video's accent color.

---

### Workflow summary (quick reference)

| Step | What you do                                     | File affected                 |
| ---- | ----------------------------------------------- | ----------------------------- |
| 1    | Plan scenes + write narration                   | `SCRIPT.md`                   |
| 2    | LLM generates JSON from script                  | `src/video_data.json`         |
| 3    | Extract narration lines                         | `Qwen3-TTS-test/scripts.json` |
| 4    | Run TTS to generate audio                       | `Qwen3-TTS-test/out/sX.wav`   |
| 5    | Measure durations, update JSON                  | `src/video_data.json`         |
| 6    | Copy audio into project                         | `public/audio/sX.wav`         |
| 7    | Render                                          | `out/GlassVideo.mp4`          |
| 8    | Generate YouTube description + thumbnail prompt | `out/GlassVideo.md`           |

---

## Common mistakes to avoid

- ❌ Do NOT use a template not listed in this file
- ❌ Do NOT use `require()` or `import` inside JSON
- ❌ Do NOT reference local files in `background` — only URLs. Local files only go in `video`, `backgroundVideo`, and `logo`
- ❌ Do NOT omit required props — the renderer will crash
- ❌ `values` and `labels` arrays in `GlassBarChart` and `Glass3Donut` must be the same length
- ❌ `Glass3Donut` expects exactly 3 values and 3 labels
- ❌ `duration` must be an integer (no decimals)
- ✅ All local file paths are relative to the `public/` folder
- ✅ `accentColor` must be a valid hex color e.g. `"#a78bfa"`
- ✅ Always start with `GlassHero` and end with `GlassOutro`
- ✅ Scene `duration` should match narration audio length (round up)
- ✅ Narration audio files must be copied to `public/audio/` before rendering
