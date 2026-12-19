---
name: cinematic-motion-studio
description: Build production-ready cinematic motion pieces from character sheets, environment references, storyboards, and shot lists. Use when creating animated ads, 3D or 2.5D story scenes, Remotion videos, GSAP timelines, Hyperframes previews, Arabic overlays, or deterministic MP4 exports.
license: MIT
---

# Cinematic Motion Studio

Use this skill to turn approved visual references into an editable, reviewable video project. Coordinate three layers: storyboard, scene assets, and final output.

## Core rule

Do not generate a full video from a paragraph when character or environment continuity matters. First freeze the visual identity:

- `characterSheet`: front, profiles, back, three-quarter, and seated views.
- `environmentSheet`: exterior, interior, counter, table, and lighting references.
- `styleFrame`: one approved frame defining palette, lens, materials, and mood.
- `storyboard`: timed shots with a camera plan and a clear purpose.

If any are missing, create a reviewable plan and stop before final rendering.

## Workflow

### 1. Create the project manifest

Store a manifest at `motion/project.json` using `references/project-schema.md`. Keep media paths relative to the project and never embed private credentials or temporary signed URLs.

### 2. Validate continuity

Every shot must declare the same character and environment IDs when continuity is required. Reject a shot that silently changes the face, clothing, floor plan, time of day, or palette.

### 3. Preview with Hyperframes

Use Hyperframes for the storyboard board and review timeline. Each panel must show the shot number, duration, camera, visual action, and copy placeholder. The board is a review artifact, not the final video.

### 4. Animate with GSAP

Use one master timeline with labels matching shot IDs. Use nested timelines per shot and separate camera, character, UI, and overlay layers. Prefer transforms and opacity.

```ts
const master = gsap.timeline({ defaults: { ease: "power2.out" } });
master.addLabel("shot-01", 0)
  .add(openCafe(), "shot-01")
  .addLabel("shot-02", 8)
  .add(noticeLicenseFolder(), "shot-02");
```

### 5. Render with Remotion

Use one Remotion composition for the final aspect ratio and frame rate. Keep Arabic copy in data, not inside generated artwork. Render titles, CTA, logo, and footer as normal text layers using the selected Arabic font.

Recommended vertical ad defaults: 1080 × 1920, 30 fps, 60 seconds, RTL overlays, 96 px safe margins, and a CTA visible for the final 2 seconds.

### 6. Verify before export

Check duration, frame size, font loading, RTL shaping, logo placement, audio sync, continuity, and final CTA. Render a low-resolution review before the final MP4.

## 3D guidance

Use Blender, Three.js, or React Three Fiber when the project needs reusable character, environment, camera, and lighting. Use image references only as locked style frames when a true 3D asset is unavailable. GSAP and Remotion animate and compose approved assets; they do not create a consistent 3D character by themselves.

## Arabic typography

Add Arabic text after scene generation. Use a real Arabic font, RTL direction, right alignment, and explicit line breaks. Never depend on a video model to render exact Arabic copy. Keep government-related claims factual and avoid implying guaranteed approval.

## Deliverables

- `motion/project.json`
- `motion/storyboard.json`
- a Hyperframes review board
- a Remotion composition
- a low-resolution review MP4
- the final MP4 and a thumbnail

See `references/project-schema.md` and `references/remotion-pipeline.md`.
