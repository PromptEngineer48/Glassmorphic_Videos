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

---

## Background System

Every template accepts a `background` prop. The system resolves it smartly — you never need to think about local vs remote:

### Option 1 — Animated preset (most impressive, zero assets needed)
Live animated backgrounds rendered in code — no image files required. Uses the template's `accentColor` for particles/glows:

| Key | What it looks like |
|---|---|
| `"particles"` | Floating glowing dots with connecting lines — dark space feel |
| `"aurora"` | Slow-moving aurora/nebula blobs with twinkling stars |
| `"grid-wave"` | Neon perspective grid with horizon glow — cyberpunk/tech |
| `"plasma-orbs"` | Large chromatic plasma balls drifting with glowing trails — dark cosmic, vivid |
| `"matrix-rain"` | Falling katakana/hex characters in columns with scanlines — digital/hacker |
| `"nebula"` | Deep space nebula with dust clouds, filaments, and multi-color star field |
| `"hex-grid"` | Hexagonal honeycomb lattice with ripple pulse wave and hot-cell flicker |

```json
{ "background": "particles", "accentColor": "#a78bfa" }
```

### Option 2 — Static photo preset (recommended for variety)
Real images stored in `public/backgrounds/`, always available offline:

| Key | Mood |
|---|---|
| `"dark-mesh"` | Dark abstract mesh — good for tech/data scenes |
| `"blue-cosmos"` | Deep blue space — cinematic, wide appeal |
| `"purple-haze"` | Purple bokeh glow — creative, brand-forward |
| `"mountain-dark"` | Dark moody mountain — nature/outdoors |
| `"neon-city"` | Neon cityscape — urban/modern/startup |
| `"starfield"` | Stars in space — big vision, aspirational |

```json
{ "background": "dark-mesh" }
```

### Option 3 — Live URL (dynamic override)
If you have found a relevant image URL (Unsplash, Pexels, etc.), pass it directly. The system detects `http://` or `https://` and uses it as-is:

```json
{ "background": "https://images.unsplash.com/photo-XXXX?w=1920&q=80" }
```

### Option 4 — No background (gradient fallback)
Omit `background` entirely. The template falls back to its built-in `backgroundGradient` default:

```json
{ "background": null }
```

### Priority logic
Animated key → `https://...` URL → static preset key → local path → gradient fallback (if omitted)

### Choosing the right background
- **Tech/data/stats scenes** → `"particles"` or `"dark-mesh"`
- **Chart/line data scenes** → `"grid-wave"` (the grid mirrors the data aesthetic)
- **Brand/logo/intro scenes** → `"aurora"` or `"purple-haze"`
- **Quote/testimonial scenes** → `"mountain-dark"` or `"neon-city"`
- **Terminal/code scenes** → `"particles"` with `accentColor: "#22c55e"` (green matrix feel)
- **Hero/opener scenes** → `"aurora"` or `"starfield"`
- **Mixed video** → vary across scenes for visual rhythm — don't repeat the same background twice in a row

---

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

### 11. `GlassTimeline`

**Use for:** Showing a sequence of milestones, steps, or events in chronological order. Great for "history of X", "how it works in N steps", product roadmaps, or process walkthroughs.

**Duration:** 8–14 seconds (more items = more time; 5 items → ~10–12s)

| Prop                 | Type             | Required | Default                                                | Notes                                                        |
| -------------------- | ---------------- | -------- | ------------------------------------------------------ | ------------------------------------------------------------ |
| `title`              | string           | ✅       | —                                                      | Heading above the timeline                                   |
| `items`              | object[]         | ✅       | —                                                      | Array of `{ label, text, icon? }`. Max ~5 items recommended. |
| `items[].label`      | string           | ✅       | —                                                      | Year, step number, or short tag e.g. `"2021"` or `"Step 1"` |
| `items[].text`       | string           | ✅       | —                                                      | Description for this milestone                               |
| `items[].icon`       | string           | ❌       | —                                                      | Optional emoji shown before the label e.g. `"🚀"`           |
| `background`         | string           | ❌       | dark gradient                                          | Background image URL                                         |
| `backgroundGradient` | string           | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback when no `background` is set            |
| `accentColor`        | string           | ❌       | `"#a78bfa"`                                            | Dot, connector line, and label color                         |
| `overlayOpacity`     | number           | ❌       | `0.5`                                                  | 0–1 darkness overlay on top of background image              |

**Example:**

```json
{
  "template": "GlassTimeline",
  "props": {
    "title": "Key Milestones",
    "accentColor": "#a78bfa",
    "background": "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "items": [
      { "label": "2017", "icon": "📄", "text": "Transformer architecture published — the blueprint for modern AI." },
      { "label": "2020", "icon": "🧠", "text": "GPT-3 launches. 175B parameters. Few-shot learning goes mainstream." },
      { "label": "2022", "icon": "💬", "text": "ChatGPT hits 100M users in 60 days — fastest product in history." },
      { "label": "2024", "icon": "⚡", "text": "Reasoning models arrive. o1 and Claude 3.5 Sonnet redefine benchmarks." },
      { "label": "2025", "icon": "🚀", "text": "Agentic AI takes over — coding, research, and automation at scale." }
    ]
  },
  "duration": 10
}
```

---

### 12. `GlassStat`

**Use for:** A single bold statistic that needs to land hard — percentages, dollar figures, user counts, speed gains. One scene, one number, maximum impact.

**Duration:** 5–8 seconds

| Prop                 | Type   | Required | Default                                                | Notes                                              |
| -------------------- | ------ | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `value`              | string | ✅       | —                                                      | The big number or value e.g. `"47%"`, `"$2B"`, `"1.8T"` |
| `label`              | string | ✅       | —                                                      | Supporting line below the value e.g. `"faster than GPT-4"` |
| `tagline`            | string | ❌       | —                                                      | Small eyebrow text above the value, shown in accent color in UPPERCASE |
| `background`         | string | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string | ❌       | `"#00e0ff"`                                            | Accent line and glow color on the value            |
| `overlayOpacity`     | number | ❌       | `0.5`                                                  | 0–1 darkness overlay on top of background image    |

**Example:**

```json
{
  "template": "GlassStat",
  "props": {
    "value": "94%",
    "label": "accuracy on coding benchmarks",
    "tagline": "Claude 3.5 Sonnet",
    "accentColor": "#00e0ff",
    "background": "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  "duration": 6
}
```

---

### 13. `GlassQuote`

**Use for:** A single bold pull-quote with author attribution. Great for expert opinions, viral claims, testimonials, or memorable stats phrased as a quote.

**Duration:** 6–10 seconds

| Prop                 | Type   | Required | Default                                                | Notes                                               |
| -------------------- | ------ | -------- | ------------------------------------------------------ | --------------------------------------------------- |
| `quote`              | string | ✅       | —                                                      | The quote text — no surrounding quotes needed       |
| `author`             | string | ✅       | —                                                      | Author name e.g. `"Sam Altman"`                     |
| `role`               | string | ❌       | —                                                      | Role or source e.g. `"CEO, OpenAI"` or `"via X"`   |
| `background`         | string | ❌       | dark gradient                                          | Background image URL                                |
| `backgroundGradient` | string | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                               |
| `accentColor`        | string | ❌       | `"#f59e0b"`                                            | Opening quote mark, accent line, and glow color     |
| `overlayOpacity`     | number | ❌       | `0.55`                                                 | 0–1 darkness overlay on top of background image     |

**Example:**

```json
{
  "template": "GlassQuote",
  "props": {
    "quote": "AI will be the most transformative technology in human history — bigger than fire.",
    "author": "Sam Altman",
    "role": "CEO, OpenAI",
    "accentColor": "#f59e0b",
    "background": "https://images.unsplash.com/photo-1677442136019-21780ecad995"
  },
  "duration": 8
}
```

---

### 14. `GlassSteps`

**Use for:** A numbered how-to list — installation steps, process breakdown, tutorial instructions. Each step animates in with a glowing numbered circle.

**Duration:** 7–12 seconds (more steps = more time)

| Prop                 | Type     | Required | Default                                                | Notes                                              |
| -------------------- | -------- | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `title`              | string   | ✅       | —                                                      | Heading above the steps                            |
| `steps`              | string[] | ✅       | —                                                      | Array of step strings. Max 5 recommended.          |
| `background`         | string   | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string   | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string   | ❌       | `"#22c55e"`                                            | Numbered circle and accent line color              |
| `overlayOpacity`     | number   | ❌       | `0.5`                                                  | 0–1 darkness overlay on top of background image    |

**Example:**

```json
{
  "template": "GlassSteps",
  "props": {
    "title": "How to Get Started",
    "accentColor": "#22c55e",
    "background": "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "steps": [
      "Install the CLI: npm install -g myapp",
      "Authenticate with your API key",
      "Run your first pipeline with a single command",
      "Monitor results in the dashboard"
    ]
  },
  "duration": 10
}
```

---

### 15. `GlassCenteredText`

**Use for:** A clean statement scene — a bold headline with optional supporting text. No charts, no data. Use for transitions, chapter breaks, bold claims, or cinematic pause moments.

**Duration:** 5–8 seconds

| Prop                 | Type   | Required | Default                                                | Notes                                              |
| -------------------- | ------ | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `title`              | string | ✅       | —                                                      | Large central headline                             |
| `text`               | string | ❌       | —                                                      | Supporting paragraph below the title               |
| `tagline`            | string | ❌       | —                                                      | Small eyebrow label above the title in UPPERCASE   |
| `background`         | string | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string | ❌       | `"#a78bfa"`                                            | Tagline and accent line color                      |
| `overlayOpacity`     | number | ❌       | `0.5`                                                  | 0–1 darkness overlay on top of background image    |
| `textAlign`          | string | ❌       | `"center"`                                             | `"left"`, `"center"`, or `"right"`                 |

**Example:**

```json
{
  "template": "GlassCenteredText",
  "props": {
    "title": "The world just changed.",
    "text": "And most people haven't noticed yet.",
    "tagline": "The Big Picture",
    "accentColor": "#a78bfa",
    "background": "https://images.unsplash.com/photo-1492724441997-5dc865305da7"
  },
  "duration": 6
}
```

---

### 16. `Glass2Stats`

**Use for:** Two big stats side by side — before/after numbers, two KPIs, dual metrics. Like `GlassStat` but for pairs.

**Duration:** 6–9 seconds

| Prop                 | Type   | Required | Default                                                | Notes                                              |
| -------------------- | ------ | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `leftValue`          | string | ✅       | —                                                      | Left stat e.g. `"94%"`, `"$2B"`, `"1.8T"`         |
| `leftLabel`          | string | ✅       | —                                                      | Label below left value                             |
| `rightValue`         | string | ✅       | —                                                      | Right stat                                         |
| `rightLabel`         | string | ✅       | —                                                      | Label below right value                            |
| `tagline`            | string | ❌       | —                                                      | Small eyebrow label above both stats               |
| `background`         | string | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string | ❌       | `"#00e0ff"`                                            | Glow color on both values                          |
| `overlayOpacity`     | number | ❌       | `0.5`                                                  | 0–1 darkness overlay                               |

**Example:**

```json
{
  "template": "Glass2Stats",
  "props": {
    "leftValue": "10x",
    "leftLabel": "faster code generation",
    "rightValue": "67%",
    "rightLabel": "reduction in bugs",
    "tagline": "Measured Results",
    "accentColor": "#00e0ff",
    "background": "https://images.unsplash.com/photo-1518770660439-4636190af475"
  },
  "duration": 7
}
```

---

### 17. `GlassProgress`

**Use for:** One to five animated progress bars — training progress, feature completion, roadmap status, skill levels, benchmark fill.

**Duration:** 7–10 seconds

| Prop                 | Type     | Required | Default                                                | Notes                                              |
| -------------------- | -------- | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `title`              | string   | ✅       | —                                                      | Heading above the bars                             |
| `items`              | object[] | ✅       | —                                                      | Array of `{ label, value, color? }`. Max 5.        |
| `items[].label`      | string   | ✅       | —                                                      | Bar label e.g. `"Training Complete"`               |
| `items[].value`      | number   | ✅       | —                                                      | 0–100 percent                                      |
| `items[].color`      | string   | ❌       | accentColor                                            | Per-bar color override                             |
| `background`         | string   | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string   | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string   | ❌       | `"#6366f1"`                                            | Default bar fill color                             |
| `overlayOpacity`     | number   | ❌       | `0.5`                                                  | 0–1 darkness overlay                               |

**Example:**

```json
{
  "template": "GlassProgress",
  "props": {
    "title": "Model Capabilities",
    "accentColor": "#6366f1",
    "background": "https://images.unsplash.com/photo-1677442136019-21780ecad995",
    "items": [
      { "label": "Coding", "value": 96 },
      { "label": "Reasoning", "value": 91 },
      { "label": "Math", "value": 84 },
      { "label": "Vision", "value": 78 },
      { "label": "Multilingual", "value": 72 }
    ]
  },
  "duration": 9
}
```

---

### 18. `GlassLineChart`

**Use for:** Showing a trend over time — growth, performance over months, adoption curve, revenue trajectory.

**Duration:** 7–10 seconds

| Prop                 | Type     | Required | Default                                                | Notes                                                      |
| -------------------- | -------- | -------- | ------------------------------------------------------ | ---------------------------------------------------------- |
| `title`              | string   | ✅       | —                                                      | Chart heading                                              |
| `values`             | number[] | ✅       | —                                                      | Data point values — any scale. 4–12 points recommended.    |
| `labels`             | string[] | ✅       | —                                                      | X-axis labels — must match length of `values`              |
| `callout`            | string   | ❌       | —                                                      | Large stat shown top-right e.g. `"+340%"`                  |
| `calloutLabel`       | string   | ❌       | —                                                      | Small label under the callout                              |
| `background`         | string   | ❌       | dark gradient                                          | Background image URL                                       |
| `backgroundGradient` | string   | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                                      |
| `accentColor`        | string   | ❌       | `"#22c55e"`                                            | Line, dots, area fill, and callout color                   |
| `overlayOpacity`     | number   | ❌       | `0.5`                                                  | 0–1 darkness overlay                                       |

**Example:**

```json
{
  "template": "GlassLineChart",
  "props": {
    "title": "Monthly Active Users",
    "callout": "+340%",
    "calloutLabel": "growth in 12 months",
    "accentColor": "#22c55e",
    "background": "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe",
    "values": [12, 18, 24, 31, 40, 58, 74, 95, 130, 180, 240, 320],
    "labels": ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  },
  "duration": 9
}
```

---

### 19. `GlassStackCards`

**Use for:** Showing 2–4 feature cards in a 2-column grid — product features, key benefits, use cases, team highlights.

**Duration:** 8–12 seconds

| Prop                 | Type     | Required | Default                                                | Notes                                              |
| -------------------- | -------- | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `heading`            | string   | ✅       | —                                                      | Heading above the card grid                        |
| `items`              | object[] | ✅       | —                                                      | Array of `{ title, text, icon? }`. 2–4 recommended.|
| `items[].title`      | string   | ✅       | —                                                      | Card headline                                      |
| `items[].text`       | string   | ✅       | —                                                      | Supporting detail                                  |
| `items[].icon`       | string   | ❌       | —                                                      | Optional emoji e.g. `"⚡"`                         |
| `background`         | string   | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string   | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string   | ❌       | `"#f472b6"`                                            | Card accent line color                             |
| `overlayOpacity`     | number   | ❌       | `0.5`                                                  | 0–1 darkness overlay                               |

**Example:**

```json
{
  "template": "GlassStackCards",
  "props": {
    "heading": "Why Developers Choose It",
    "accentColor": "#f472b6",
    "background": "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    "items": [
      { "icon": "⚡", "title": "Blazing Fast", "text": "Responses in under 200ms with edge-optimised inference." },
      { "icon": "🔒", "title": "Private by Default", "text": "Zero data retention. Your prompts never leave your infra." },
      { "icon": "🧠", "title": "Long Context", "text": "200K token window handles entire codebases in one shot." },
      { "icon": "🔧", "title": "Tool Use", "text": "Native function calling with structured JSON output." }
    ]
  },
  "duration": 10
}
```

---

### 20. `GlassComparison`

**Use for:** Side-by-side Before vs After, Without vs With AI, Old vs New. Two panels with bullet points and a VS divider.

**Duration:** 8–12 seconds

| Prop              | Type     | Required | Default                                                | Notes                                                  |
| ----------------- | -------- | -------- | ------------------------------------------------------ | ------------------------------------------------------ |
| `title`           | string   | ✅       | —                                                      | Heading above both panels                              |
| `left`            | object   | ✅       | —                                                      | `{ label, points[], icon? }` — the "before/worse" side |
| `right`           | object   | ✅       | —                                                      | `{ label, points[], icon? }` — the "after/better" side |
| `left.label`      | string   | ✅       | —                                                      | Panel heading e.g. `"Without AI"`                      |
| `left.points`     | string[] | ✅       | —                                                      | Bullet points. Max 4 recommended.                      |
| `left.icon`       | string   | ❌       | —                                                      | Optional emoji for the panel heading                   |
| `right.label`     | string   | ✅       | —                                                      | Panel heading e.g. `"With AI"`                         |
| `right.points`    | string[] | ✅       | —                                                      | Bullet points. Max 4 recommended.                      |
| `right.icon`      | string   | ❌       | —                                                      | Optional emoji for the panel heading                   |
| `accentColor`     | string   | ❌       | `"#22c55e"`                                            | Right (positive) panel highlight color                 |
| `background`      | string   | ❌       | dark gradient                                          | Background image URL                                   |
| `overlayOpacity`  | number   | ❌       | `0.5`                                                  | 0–1 darkness overlay                                   |

**Example:**

```json
{
  "template": "GlassComparison",
  "props": {
    "title": "Manual vs AI-Assisted Development",
    "accentColor": "#22c55e",
    "background": "https://images.unsplash.com/photo-1497366216548-37526070297c",
    "left": {
      "label": "Manual",
      "icon": "🐌",
      "points": [
        "Write boilerplate from scratch every time",
        "Hours spent on repetitive CRUD code",
        "Tests written last — or never",
        "Documentation always out of date"
      ]
    },
    "right": {
      "label": "With AI",
      "icon": "🚀",
      "points": [
        "Generate full components in seconds",
        "Focus only on business logic",
        "Tests auto-generated alongside code",
        "Docs written inline, always current"
      ]
    }
  },
  "duration": 10
}
```

---

### 21. `GlassLogoIntro`

**Use for:** Brand reveal — animated logo pop with name and tagline. Use as an alternative opener or for sponsored segments. Requires a local logo file.

**Duration:** 5–8 seconds

| Prop                 | Type   | Required | Default                                                | Notes                                              |
| -------------------- | ------ | -------- | ------------------------------------------------------ | -------------------------------------------------- |
| `logo`               | string | ✅       | —                                                      | Path relative to `public/` e.g. `"logos/logo.png"` |
| `name`               | string | ❌       | —                                                      | Brand name shown below the logo                    |
| `tagline`            | string | ❌       | —                                                      | Small tagline below the name                       |
| `background`         | string | ❌       | dark gradient                                          | Background image URL                               |
| `backgroundGradient` | string | ❌       | `"linear-gradient(135deg, #0f0c29, #302b63, #24243e)"` | CSS gradient fallback                              |
| `accentColor`        | string | ❌       | `"#a78bfa"`                                            | Glow ring color around the logo                    |
| `overlayOpacity`     | number | ❌       | `0.45`                                                 | 0–1 darkness overlay                               |

**Available local logos:** `logos/logo.png`

**Example:**

```json
{
  "template": "GlassLogoIntro",
  "props": {
    "logo": "logos/logo.png",
    "name": "PromptEngineer",
    "tagline": "AI tools for builders",
    "accentColor": "#a78bfa"
  },
  "duration": 6
}
```

---

### 22. `GlassTerminal`

**Use for:** Showing CLI commands typing out live — installs, API calls, build outputs. More cinematic than `GlassCodeBlock` — dark terminal aesthetic, line-by-line reveal with blinking cursor.

**Duration:** 6–12 seconds (more lines = more time)

| Prop                 | Type     | Required | Default              | Notes                                                         |
| -------------------- | -------- | -------- | -------------------- | ------------------------------------------------------------- |
| `title`              | string   | ✅       | —                    | Label above the terminal window                               |
| `lines`              | string[] | ✅       | —                    | Array of command strings — each types in one by one. Max 6.   |
| `background`         | string   | ❌       | dark gradient        | Background image URL                                          |
| `backgroundGradient` | string   | ❌       | near-black gradient  | CSS gradient fallback                                         |
| `accentColor`        | string   | ❌       | `"#22c55e"`          | Prompt `$` color and cursor color                             |
| `overlayOpacity`     | number   | ❌       | `0.6`                | 0–1 darkness overlay                                          |

**Example:**

```json
{
  "template": "GlassTerminal",
  "props": {
    "title": "Deploy in 3 commands",
    "accentColor": "#22c55e",
    "lines": [
      "npm install -g myplatform-cli",
      "myplatform login --api-key $API_KEY",
      "myplatform deploy ./my-agent --prod"
    ]
  },
  "duration": 9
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
