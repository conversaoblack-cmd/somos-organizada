---
name: motionboard
description: Estúdio de motion (studio/), receitas de plano com tempos, curvas, câmera e luz medidos em filmes de lançamento (Apple, Linear, Vercel): uma forma virando a seguinte, match cut, luz que revela, marca acendendo, onda em dominó, foco que passa, empurrão no aparelho, tipografia cinética. Use ao desenhar uma transição ou um plano de vídeo. Não use para telas do site ou dos painéis.
license: MIT
---

# Motionboard (receitas adaptadas para o estúdio)

Cada receita traz a tabela `Spec` (tempo, curva, câmera, sincronia), o porquê e o que ela NÃO é. O original roda em HyperFrames
(HTML + GSAP, 1920x1080); aqui só o texto foi instalado. Nada é baixado.

## Como usar aqui

1. Escolha UMA receita pelo gesto da cena, não pelo efeito. A forma de uma cena vira a forma da próxima.
2. Leia a `Spec` inteira e traduza para Remotion: tudo função do quadro (30 fps: 0,1 s = 3 quadros), 1080x1920.
3. Tire o princípio (ordem dos eventos, curvas, sobreposição), nunca o visual da marca de origem.
4. As leis do dono (`docs/jurisprudencia-do-dono.md`) e as skills `somos-*` vencem: um foco por quadro, fundo calmo, tela real do
   produto (a receita que manda reconstruir a tela em código NÃO vale), sem flare, glitch ou estética de efeito.

## Receitas

- `recipes/3d-tilted-ui-depth-of-field.md`: A UI plane tilted 10–15° and shot up close, with only the active row in focus and the rest blurred.
- `recipes/button-click-animation.md`: Three words, Design. Build. Launch., cut in one after another on white. A large blue Publish button scales in, a cursor arrow glides to it, and the click squashes the button and sends ripples out. The label turns into a spinner, then a check with Live, and the film ends on the Plume lockup.
- `recipes/card-flip-animation.md`: The preview card rotates 180° around the Y axis and its back face shows the code.
- `recipes/checkmark-animation.md`: A TV setup screen titled Setting up Halo shows a streaming box icon with pulse rings and the line Connecting to Living Room…. The icon turns into a large green circle, a check draws in, one ring pulses out and the line changes to You're all set, before the Halo lockup.
- `recipes/converge-logo-reveal.md`: At the end, multiple elements gather and compress into a single icon or logo, always centered in the frame.
- `recipes/crash-zoom.md`: A wide frame shows a laptop running a build with the line UP TO 18× FASTER BUILDS below it. The camera punches into the 18× in 0.4s and lands sharp with a shake on a 450px number and 41m 02s → 2m 17s, punches through it onto FASTER BUILDS, then crashes back out to the laptop, now showing Passed, before the Torrent lockup.
- `recipes/device-push-in-focus.md`: A line-art 3D laptop turns upright while closed, opens, pushes in on the keyboard, then pans from key to key in step with the option selected in the UI beside it.
- `recipes/dolly-zoom-effect.md`: The camera backs away while the lens zooms in, so the phone holds its size in frame, the perspective behind it flattens, and the hall collapses into one wall of dashboard.
- `recipes/domino-wave.md`: A domino wave is a row of objects that perform the same move one after another with a fixed delay, so the motion travels along the row like a wave. Here 36 cubes each flip 90 degrees while the camera pans along the line.
- `recipes/focus-hop.md`: A highlight block or focus frame hops one cell at a time with the cursor, and the frame can take the color of the icon inside it.
- `recipes/glow-logo-animation.md`: On pure black, the sub-line Series 3 blooms up alone in a soft red to violet glow. It slides down to its place, the Pulse mark and wordmark rise above it, then the kicker Introducing and the tagline Know your heart. arrive and the lockup holds still.
- `recipes/infinite-zoom.md`: The camera dives into one card, its preview fills the frame and becomes the next screen, and after four levels the shot lands on the first screen again, so it loops.
- `recipes/kinetic-typography.md`: Kinetic typography is animated text where movement, timing and placement carry meaning. Here a spec line is split into words on uneven baselines, with a connector word stepping up letter by letter.
- `recipes/light-beam-effect.md`: Small laptops on black each throw a trapezoid beam of light with an app screen inside it. The beams swing, hand off, merge into one wide beam that carries a stat along its right edge, and the last laptop closes.
- `recipes/light-reveal.md`: A light reveal brings a subject out of darkness by raising the light on it, starting from a pure black frame. Here the product appears on exposure alone with a barely perceptible push-in, and the closing shot runs the same move in reverse.
- `recipes/locked-layout-reskin.md`: Layout positions stay locked while the color scheme and fonts hard-cut every 6–10 frames.
- `recipes/logo-carousel.md`: A headline, Connects to the tools you already use., sits above two rows of white integration cards that rise in one by one. Then row 1 scrolls left and row 2 scrolls right at constant speed with soft fades at the edges, before the Hatch lockup.
- `recipes/logo-outro.md`: A mark appears alone, the wordmark slides out of it to form a lockup with a tagline, and the lockup holds. Then the letters drop out one by one from the last backwards, the mark shrinks to a point and the frame cuts to black.
- `recipes/logo-wordmark-reveal.md`: A logo mark sits centered, then the wordmark unfolds from behind it or outward from its center, optionally with a scramble-then-lock effect.
- `recipes/macro-pull-out-reveal.md`: The camera drifts slowly across a surface at extreme close range, then one pull-back reveals the whole device or page.
- `recipes/match-cut-transition.md`: A match cut transition swaps one shot for another that puts a matching object at the same point on screen, so the viewer's gaze never moves.
- `recipes/morph-transition.md`: One element keeps morphing into the next, replacing cuts, so the whole sequence has no hard cut.
- `recipes/one-word-per-cut.md`: One line is split into one word per shot. Each word sits at the center of the frame over a different product screen, file-name captions follow, then the full line lands on a cream card before the wordmark.
- `recipes/outline-to-solid-reveal.md`: A wireframe or light-drawn outline appears first, then fills into a solid shape or material.
- `recipes/phone-mockup-animation.md`: The film opens on a keyboard close-up as Draft a reply to Maya is typed and each key lights up. One long pull-back reveals a phone standing on a flat apricot field while the sent bubble lifts, a reply streams in and a draft email card appears. The phone turns a few degrees, slides left and the Tern lockup lands.
- `recipes/pile-up-and-clear.md`: Tasks, tags, or events pile up one by one until the screen is full, then clear in one step to a single result state.
- `recipes/qr-code-animation.md`: A light end card for Tide: the mark, the name, a two-line pitch and two store buttons on the left, a large white card on the right. The three corner squares of a QR code land, the rest of the code fills in along a diagonal, the Tide mark pops in at its centre, and one scan beam sweeps it from top to bottom before the card holds still. The code is real and opens motionboard.app; the Linear card in the original is static, so the build-in is our recreation.
- `recipes/rack-focus.md`: A large insight card sits sharp in the foreground with a blurred laptop behind it. Focus pulls to the laptop, the card softens and drifts away, a second card slides in from the right and takes focus back, and a last pull lands on the headline Every dollar, in focus. before the Corsa lockup.
- `recipes/smash-cut.md`: A loud crowd scene full of beams and flashes hard-cuts in one frame to pure black, a white line types in word by word, and then green LEDs light between the lines while the sensor rises out of the dark and shrinks into the mark.
- `recipes/text-behind-object-effect.md`: A giant headline sits behind a product window and the window covers its lower edge. The window holds still while each feature swaps the headline: the old word sinks behind it, the new word rises from behind it, and the app content changes on the same frame.
- `recipes/text-object-interleave.md`: Text and object interleave in depth: type rises from behind the product, a device slots into a gap in a sentence, or a word passes through an object and comes out as another word.
- `recipes/typing-animation.md`: A typing animation (typewriter effect) shows text one character at a time with a cursor at the end of the line. This one types at uneven human speed, backspaces over a typo, then deletes and retypes.
- `recipes/whip-pan-transition.md`: A blush laptop sits on a white seamless with Hello Wren on its screen. It whips out to the left in a horizontal smear while an indigo laptop with a different screen swings in from the right and lands. A second whip brings in a closed graphite lid seen from above, and a third brings in the Wren lockup.
- `recipes/wipe-flash-transition.md`: A foreground wipe transition covers the frame with a defocused object that sweeps across it, hiding the cut between two scenes. The flash version blows a central glow out to white before the next scene.
