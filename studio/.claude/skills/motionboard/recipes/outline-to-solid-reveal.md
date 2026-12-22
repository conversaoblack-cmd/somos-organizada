# Outline-to-Solid Reveal

Motionboard shot name: Outline to Solid

A wireframe or light-drawn outline appears first, then fills into a solid shape or material.

- Position in a launch film: Product reveal
- Film length: 11s, 1920x1080


## Matches requests like

- Draws the outline first, then fills it in solid
- A light draws the product's shape in one stroke
- A wireframe turns into a solid logo

## Spec

| Item | Value |
| --- | --- |
| Timing | Film 11s. Product shot 0–8.2s: light point fades in 0.45–1.0s, outline draw 1.0–4.0s (3.0s, 90 frames), solid body fades in 3.3–4.8s (1.5s, 45 frames, overlapping the last 0.7s of the draw), wide highlight 3.8–5.3s (peaks 0.5s, 15 frames, after the body), outline fades to 14% 4.6–5.7s, LED 5.5–6.1s, still, then push 6.3–8.2s. Short logo version 8.2–11.0s (2.8s): wireframe 8.22–8.62s (0.4s) + fill wipe 8.66–9.26s (0.6s) |
| Easing | Outline draw `cubic-bezier(0.65,0,0.35,1)` (power2.inOut: slow, then fast, then slow); body and highlight fade in on the same curve; light point and outline fade sine.inOut; push power2.in; the fill wipe uses power2.inOut |
| Camera | Perspective, 18° fov, fixed camera; still until 6.3s (1.0s after the highlight peak), then a slow push-in of 5% (scale 1.00→1.05) to 8.2s |
| Subject | A light point starts at the top center and two heads extend symmetrically to both sides, drawing the full outline down to the bottom center; line about 1.5px (tube radius 0.0105 units) with bloom and a halo on the heads; the solid body fades in inside the outline, and the brightest wide highlight (a separate light pass) comes last |
| Style | Pure black background, cool white line (`rgb(214,235,255)`), ACES tone mapping at exposure 1.2, bloom, 0.016 grain; the logo version uses a white background with a gray wireframe (`#b4b4b6`, 1.5px), a black solid (`#0b0b0c`) wiping in from left to right, and construction lines at 10% opacity |

## Why it works

The shape comes before the material, so the first thing viewers remember is the silhouette. The light stays the only light source, and when the solid appears its highlight sits where the light comes from. The wireframe stage has very low opacity, so it does not compete with the solid that follows.

## Prompt

> Build a product opening called Outline to Solid. Pure black background, 18° fov fixed camera. A point of light fades in at the top center over 0.45–1.0 seconds, then from 1.0s two heads extend symmetrically to both sides, tracing the full outline of your product down to the bottom center, with line width about 1.5px and bloom plus a halo on the heads. The outline draw uses power2.inOut (cubic-bezier(0.65,0,0.35,1)) and takes 3 seconds. When the outline is nearly closed (3.3s), the solid product fades in inside it over 1.5 seconds, and the wide highlight, a separate light pass from above, reaches full brightness 0.5 seconds after the body (3.8–5.3s). The outline fades to 14% over 4.6–5.7s and a small LED comes on at 5.5–6.1s. Then hold still until 6.3s and push in slowly by 5% (power2.in) until 8.2s. For a logo (a 2.8-second cut on white): fade in a gray wireframe and 10%-opacity construction lines over 0.4 seconds, then wipe in a black solid from left to right over 0.6 seconds with power2.inOut, fade the wireframe and construction lines out, and scale the lockup 1.00→1.03 across the cut.

## Often confused with

- [Light Reveal](./light-reveal.md): Light Reveal raises overall exposure; Outline to Solid shows the line first, then the solid.
- [Rotating Logo Reveal](./rotating-logo-reveal.md): Rotate to Lockup aligns to the target by rotating; Outline to Solid changes the material from line to surface.

