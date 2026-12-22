# Logo Outro

Motionboard shot name: Letter Drop Outro

A mark appears alone, the wordmark slides out of it to form a lockup with a tagline, and the lockup holds. Then the letters drop out one by one from the last backwards, the mark shrinks to a point and the frame cuts to black.

- Position in a launch film: Ending
- Film length: 10.2s, 1920x1080


## Matches requests like

- The letters fall off the logo one by one and it goes black
- The logo and name hold, then the name drops away letter by letter
- The logo shrinks to a dot and the video cuts to black

## Spec

| Item | Value |
| --- | --- |
| Timing | Film 10.2s: the mark appears alone 0.3–1.3s (1.0s) and its ember core lands 0.7–1.4s; the mark holds to 2.8s with one ember breath at 1.7–2.7s; core pulse at 2.8s; the mark moves left and the wordmark unfolds 3.0–4.3s (1.3s), letters from 3.05s at 0.08s stagger (1.25s each); tagline 4.6–5.5s (0.9s); the lockup holds still 5.5–8.0s (2.5s); letters drop 8.0–8.85s, last letter first, 0.09s apart, 0.4s each; tagline fades 8.15–8.6s; mark shrinks 8.8–9.4s; hard cut to black at 9.4s, held 0.8s to the end |
| Easing | Mark and wordmark `cubic-bezier(0.16,1,0.3,1)` (expo.out); mark `scale 0.55→1` and opacity 0→1 in 1.0s; core `scale 0→1` with `back.out(2)` 0.7s; breath `sine.inOut` 0.5s up and 0.5s down (core 1→1.22→1, glow 1→0.55→1); ignite pulse core 1→1.3 in 0.22s `power2.out` and back in 0.6s `power2.inOut`; mark `x D→0` while a `clip-path` left edge slides from D−56px to −80px; letters blur 12px→0 and opacity 0→1 (0.4s `power1.out`); drop `y 0→60px` with opacity →0 in 0.4s `power2.in`; mark `scale 1→0.02` in 0.6s `power3.in` |
| Camera | Locked frame, no camera move. The lockup is one centred row, and the mark starts offset by D = (56 + wordmark width)/2 so it sits alone at the centre; the lockup holds completely still for 2.5s. The mark shrinking to a point stands in for a camera pull-away before the cut |
| Subject | A 220×220px mark: a white diamond ring (outer points at 8 and 192, inner points at 52 and 148 on a 200-unit grid, even-odd fill) around an orange diamond core, with a soft 800px orange glow behind it. The wordmark 'Cinder' has 6 letters in Inter weight 700, 184px, tracking −0.03em, 56px right of the mark; the tagline 'Write less. Ship more.' is 50px, weight 500, centred, its box starting 40px under the row |
| Sync | The clip edge on the wordmark and the mark's `x` run the same 1.3s with the same ease, so the edge follows the mark's right side; the first letter starts 0.05s after the mark; the core pulse at 2.8s leads the move by 0.2s; the glow fades while the last letters drop; the mark's shrink starts as the first letter finishes falling (8.8s) and the cut at 9.4s lands when the mark has become a point |
| Style | Near-black `#0a0a0b` background, off-white `#f3f0ea` mark and wordmark, tagline `#9d9a93`, one accent, ember orange `#ff6a2b`, in the core and in the glow (alpha 0.22 at the centre); soft vignette to 0.45 black; the end frame is pure `#000` |

## Why it works

The lockup has to be read before it is taken apart, so the film holds it still for 2.5s and only then starts the exit. Dropping the letters from the last one backwards undoes the unfold in reverse order, so the name leaves the way it arrived and the mark is the last thing on screen. Shrinking that mark to a point gives the cut to black a reason to happen on that frame, and the 0.8s of pure black marks the end of the film. Keeping the glow, the tagline and the letters on slightly different fade times stops the exit from reading as one block disappearing. The single orange core is the only colour, so the eye stays on the mark.

## Prompt

> Build a brand outro called Letter Drop Outro on a near-black background (#0a0a0b), 1920x1080, 10.2 seconds, one paused GSAP timeline. The mark is an original geometric SVG, 220px, drawn on a 200-unit grid: a white (#f3f0ea) diamond ring with an even-odd cut-out, outer points at 8 and 192 and inner points at 52 and 148, around a small orange (#ff6a2b) diamond core, with a soft 800px radial orange glow behind it (alpha 0.22 at the centre). Beat 1: at 0.3s the mark appears alone at the centre of the frame, scale 0.55 to 1 and opacity 0 to 1 over 1.0s with expo.out. The core scales from 0 to 1 with back.out(2) at 0.7s, and from 1.7s the core and glow breathe once (core 1 to 1.22 and back, glow 1 to 0.55 and back, sine.inOut, 0.5s each way). Beat 2: at 2.8s the core pulses to 1.3 and back. At 3.0s the mark slides left to its lockup position over 1.3s with expo.out, while the wordmark Cinder (Inter 700, 184px, letter-spacing -0.03em, 56px to the right of the mark) is revealed from behind it. Lay the mark and wordmark out as one centred flex row. Start the mark offset by D = (56 + wordmark width)/2, measured from the laid-out DOM, so it sits alone at the centre. Hide the wordmark with a clip-path whose left edge starts at D minus 56px and slides to -80px in the same 1.3s with the same ease, so the edge follows the mark's right side. Each letter is its own span that starts from the clip edge, slides to place and goes from blur 12px to sharp over 1.25s with expo.out, starting at 3.05s with 0.08s between letters, and fades in over 0.4s. At 4.6s the tagline Write less. Ship more. (50px, weight 500, #9d9a93, centred, its box starting 40px under the row) rises 16px and fades in over 0.9s with expo.out. Hold the whole lockup completely still from 5.5s to 8.0s so it can be read. Beat 3, the outro: from 8.0s the letters drop out one by one from the last letter backwards, 0.09s apart; each falls 60px and fades to 0 in 0.4s with power2.in. At 8.15s the tagline fades out over 0.45s, and at 8.6s the glow fades. At 8.8s the mark shrinks to scale 0.02 over 0.6s with power3.in. At 9.4s a pure black layer switches on in one frame (a hard cut) and holds 0.8s to the end. Set initial hidden states in CSS (opacity 0) and use .to() tweens with explicit end values. Add a soft vignette (transparent to 0.45 black). Do not use CSS transforms on elements GSAP animates; wrap them in a parent. Replace the mark, the name and the tagline with the product's own, and recompute D and the letter positions from the measured width of the name.

## Often confused with

- [Logo Wordmark Reveal](./logo-wordmark-reveal.md): Logo Wordmark Reveal builds the lockup on a light background after a product window and ends by holding it; Letter Drop Outro builds a plainer lockup on black and then takes it apart letter by letter before a cut to black.
- [Rotating Logo Reveal](./rotating-logo-reveal.md): Rotate to Lockup spins an object into the logo and holds the lockup to the end; here the lockup is taken apart, the mark shrinks to a point and the frame cuts to black.

