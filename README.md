# Remotion video

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Welcome to your Remotion project!

## Commands

**Install Dependencies**

```console
npm i
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).



# AI Glassmorphic Video Generator
### Remotion + JSON + LLM-driven motion design

This project demonstrates how to generate **high-quality glassmorphic videos automatically** using structured data (JSON).

Goal:

> Let an LLM (Claude Code or similar) design the layout → automatically render premium motion graphics video.

We moved from traditional tools like After Effects into a fully programmable pipeline.

---

# Final Result

We achieved:

• glassmorphism UI panels  
• blurred background effects  
• animated charts  
• smooth motion animation  
• GPU rendering  
• reusable templates  
• JSON-driven layouts  

Pipeline:

JSON → React components → Remotion → MP4 video

---

# Why this project exists

AI models can generate structured content easily, but creating visually appealing videos still requires manual tools like:

• After Effects  
• Premiere Pro  
• Canva  
• PowerPoint  

These tools are powerful but difficult to automate.

We wanted:

• cinematic visual quality  
• programmable layouts  
• scalable automation  
• LLM-friendly structure  
• GPU rendering  

---

# Attempts and Learnings

## Attempt 1 — PowerPoint XML automation

Idea:
Use glassmorphic PowerPoint templates and modify XML programmatically.

PPTX files contain structured XML:

ppt/slides/slide1.xml  
ppt/theme/theme1.xml  

Advantages:

• structured layout  
• easy text replacement  

Limitations:

• limited animation capability  
• not suitable for cinematic output  
• export pipeline complex  

Conclusion:
Good for slide automation but not modern motion graphics.

---

## Attempt 2 — Python MoviePy video generation

Pipeline:

JSON → MoviePy → MP4

Advantages:

• pure Python  
• easy automation  
• quick prototype  

Limitations:

• limited animation quality  
• weak blur effects  
• basic typography  
• not comparable to After Effects  

Conclusion:
Useful proof-of-concept but insufficient visual quality.

---

## Attempt 3 — After Effects template automation

Envato templates provide high-quality animation.

Challenges:

• AE files are binary (.aep)  
• automation requires ExtendScript  
• difficult to scale  
• requires Adobe environment  

Conclusion:
High quality but difficult to automate programmatically.

---

# Final Solution — Remotion

Remotion allows video creation using React components.

Advantages:

• programmatic layout  
• real blur effects  
• smooth animation curves  
• SVG graphics  
• GPU rendering  
• LLM-friendly JSON structure  
• highly scalable  

Architecture:

LLM → JSON layout → Remotion components → MP4 video

---

# Core Concept

Each video is defined using JSON.

Example:

```json
{
 "scenes":[
  {
   "template":"glass_chart",
   "props":{
     "title":"Completion",
     "value":"+56.4%"
   }
  }
 ]
}
