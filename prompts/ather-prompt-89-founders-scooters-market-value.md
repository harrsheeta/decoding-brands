# PROMPT 89 — Founders → Scooter Road → Market Value Graph (founders_scooters_market_value, 13.5 s, Decoding Brands — Ather)

Copy everything below this line into a new chat and attach the VO clip.

---

Build a motion-graphics animation for my video from the attached VO. Everything you need is in this prompt. The ONLY thing you may ask me before building is about images (see "Images"). Don't ask anything else. Build it, check it, and deliver.

## Output
- Full-frame 3840x2160, 29.97 fps (30000/1001), H.264, CRF 18, yuv420p. The art fills the whole frame.
- Design in a 1920x1080 space and render at 2x (Python + pycairo for vector art, numpy/Pillow for compositing, ffmpeg to encode).
- Deliver two files: `founders_scooters_market_value_4K_vo_sfx.mp4` (VO + sound effects) and `founders_scooters_market_value_4K_sfx.mp4` (sound effects only).
- Length = VO length (~13.5 s).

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
> Look at Ather… it makes more than 1,000 scooters every day… it turned profitable… [second line] its market value went from ₹11,259 crore at listing to more than ₹75,000 crore.

## Beats
1. **Founders (0.0-0.9 s):** a top-down photo of the two founders standing side by side, centred on a dark floor with a soft spotlight. Hold, then pull out as the road builds.
2. **Scooter road (0.9-6.5 s):** below them a grey asphalt strip with lane markings fills with rows of top-down scooters (white, black, red), four per row, scrolling up toward the founders. A small counter on the right with a caret: "427 scooters every day", counting up to "1,000+" on "more than 1,000 scooters".
3. **Profitable (on "turned profitable", ~6.5 s):** a mint-green lane patterned with small ₹ symbols slides in on the left of the road, with the label "Profitable >".
4. **Camera travels down (~8.0 s):** the canvas scrolls down into an empty graph: y-axis "Market value (₹ crore)" 0-80,000, x labels May 2025 (listing), Dec 2025, Dec 2026. The "1,000+" figure is briefly left floating, then fades.
5. **Bars (on each figure):** a light-green bar "₹11,259 cr" for May 2025, then the Dec 2025 bar grows to "₹28,819 cr" with a white scooter cut-out standing inside it, then the Dec 2026 bar grows tall in bottle green to ">₹75,000 cr", with a red scooter cut-out. Labels count up while the bars grow; the ">" appears only once the last bar lands. Hold.

## Sound
Soft footstep-like thump on the founders, a rolling conveyor hum while the road scrolls, ticks on the counter, a bright chime on "profitable", a whoosh for the camera move, rising tones as each bar grows and a hit on the last one.

## Images — the only thing you may ask about
Before building, ask me only one thing: whether I'll upload a top-down photo of the two founders, top-down cut-outs of Ather scooters in several colours, and white and red side-view scooter cut-outs, or you should source them. If I don't reply, source them yourself (official press images and footage first) and say what you used.

## Before delivering
Render half-scale preview stills at each beat and check: text crisp and fully decoded, nothing overlapping or clipped, the composition balanced, figures exactly as in the VO, and every change landing on its word. Fix anything wrong, then render the 4K files, mux both versions and send them to me.
