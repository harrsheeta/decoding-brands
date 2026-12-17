# PROMPT 91 — Ather Income: ₹4.2 Cr → ~₹1,800 Cr (income_4cr_to_1800cr, 8.9 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `income_4cr_to_1800cr_4K_vo_sfx.mp4` (VO + sound effects) and `income_4cr_to_1800cr_4K_sfx.mp4` (sound effects only).
- Length = VO length (~8.9 s).

## Show look: "Decoding Brands" Ather episode, dark graph style
Ignore any saved themes from other episodes; follow ONLY this look.
- **Background:** #090909 with a soft radial lift (centre just above the middle, up to about +36 brightness) and a faint graph-paper grid in #1A1A1A, with a black vignette so the edges fade out.
- **Type:** Inter Regular for axis labels and tick numbers (~14-18 px, #ECECEC), Inter Bold for figures (~26-34 px). Axis titles run vertically up the y-axis.
- **Axes:** 1.5 px off-white lines that draw on from the origin; tick labels fade in bottom to top.
- **Bars:** narrow bars textured with an upright ₹1,000 note (Gandhi's face and the "1000" showing, note borders cropped out), tinted as a duotone: bottle green (shadow #003224, highlight #4EA67E) for growth, red (shadow #681012, highlight #D6605A) for a fall or a loss. Bars grow from the axis with ease-out cubic while a label counts up; the final figure pops with a small overshoot.
- **Motion:** smooth and eased. Every change lands on its word in the VO.

## VO and timing
Transcribe the attached VO with word timestamps (faster-whisper "small"; if PyAV throws an error, convert to 16 kHz mono WAV first). Use the real timestamps: every visual change lands on its word. The times below come from the original edit, so treat them as a guide.

Expected transcript:
> In FY 2019, Ather's income was Rs 4.2 crore. But by FY 2023, it was around Rs 1800 crore.

## Beats
1. **Axes (0.05-0.75 s):** y-axis "Ather's income (₹ crore)" 0-2,000 in steps of 500; the x label "FY 2019" appears on "2019" (~0.25 s).
2. **"Rs 4.2 crore" (1.3-2.6 s):** a red note bar rises, but drawn to true scale it is only a sliver (~0.2% of the final bar). "₹4.2 cr" pops in just above it on "4.2" (~2.3 s).
3. **"FY 2023" (~4.2 s):** the second label appears and a bottle-green note bar grows (4.55-6.7 s) with Gandhi's face and the "1000" visible on the note texture.
4. **"Rs 1800 crore" (~6.1 s):** "~₹1,800 cr" pops in, centred inside the bar. Hold.

## Sound
Ticks as the axes draw, a short low tone for the tiny bar, a long rising tone for the big bar, a cash-register style hit on "1800".

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload a ₹1,000 note image (used as the bar texture), or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
