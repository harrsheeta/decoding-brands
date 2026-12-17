# PROMPT 90 — EV Sales: ~1 Lakh → 16,000 (ev_sales_1lakh_to_16000, 13.3 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `ev_sales_1lakh_to_16000_4K_vo_sfx.mp4` (VO + sound effects) and `ev_sales_1lakh_to_16000_4K_sfx.mp4` (sound effects only).
- Length = VO length (~13.3 s).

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
> Look at this. In 2011-2012, Indians bought close to 1 lakh electric vehicles, and almost all of them were two-wheelers. But by 2014-2015, that same number had fallen to just 16,000.

## Beats
1. **"Look at this" (0.05-0.75 s):** the axes draw on. Y-axis title "Electric vehicles sold in India", ticks 20,000 to 1,20,000.
2. **"2011-2012" (~1.1 s):** the x label "2011-12" fades up and a plain bottle-green bar starts rising.
3. **"1 lakh" (~3.4 s):** the bar reaches ~1,00,000 and "~1 lakh" pops in, centred inside the bar in white Inter Bold.
4. **"two-wheelers" (~6.4 s):** a white electric scooter (3D-rendered, no brand logos) pops onto the top of the bar, turns briefly from a three-quarter view to the side view, and settles. It does not keep spinning.
5. **"2014-2015" (~7.7 s):** the second label "2014-15" appears and a short red bar rises (~9.4-11.5 s).
6. **"16,000" (~11.0 s):** "16,000" pops in just above the red bar. Hold.
Bars are plain duotone colour here (no note texture, no ₹), because these figures are vehicle counts, not money.

## Sound
A soft tick as each axis draws, a rising tone under each bar, a pop on each label, and a short turntable whoosh as the scooter turns.

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload a 3D model or turntable render of a white electric scooter with logos removed, or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
